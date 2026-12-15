"""Generate Indonesian voice-over per scene with edge-tts (word boundaries included).

Usage:
    python scripts/generate_vo.py
    python scripts/generate_vo.py --rate "+4%" --voice id-ID-ArdiNeural
"""

from __future__ import annotations

import argparse
import asyncio
import json
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = ROOT / "scripts" / "vo_script.json"
OUT_DIR = ROOT / "public" / "audio" / "vo"
RAW_PATH = ROOT / "src" / "data" / "vo-raw.json"


async def synth_scene(scene: dict, voice: str, rate: str, pitch: str) -> dict:
    out_file = OUT_DIR / scene["file"]
    for attempt in range(1, 5):
        try:
            communicate = edge_tts.Communicate(
                scene["spoken"],
                voice,
                rate=rate,
                pitch=pitch,
                boundary="WordBoundary",
            )
            words = []
            audio_chunks = []
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_chunks.append(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    words.append(
                        {
                            "text": chunk["text"],
                            "startMs": round(chunk["offset"] / 10000, 2),
                            "durationMs": round(chunk["duration"] / 10000, 2),
                        }
                    )
            if not audio_chunks or not words:
                raise RuntimeError("empty audio or no word boundaries")
            out_file.write_bytes(b"".join(audio_chunks))
            last = words[-1]
            return {
                "id": scene["id"],
                "file": f"audio/vo/{scene['file']}",
                "spoken": scene["spoken"],
                "voice": voice,
                "rate": rate,
                "pitch": pitch,
                "words": words,
                "speechEndMs": round(last["startMs"] + last["durationMs"], 2),
            }
        except Exception as exc:  # noqa: BLE001
            print(f"  attempt {attempt} failed for {scene['id']}: {exc}", file=sys.stderr)
            await asyncio.sleep(1.5 * attempt)
    raise RuntimeError(f"Failed to synthesize scene {scene['id']}")


async def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--rate", default=None, help='override rate, e.g. "+4%"')
    parser.add_argument("--voice", default=None, help="override voice")
    parser.add_argument("--only", default=None, help="comma separated scene ids")
    args = parser.parse_args()

    script = json.loads(SCRIPT_PATH.read_text(encoding="utf-8"))
    voice = args.voice or script["voice"]
    rate = args.rate or script["rate"]
    pitch = script.get("pitch", "+0Hz")
    only = set(args.only.split(",")) if args.only else None

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    raw = {"voice": voice, "rate": rate, "pitch": pitch, "scenes": []}
    if RAW_PATH.exists():
        old = json.loads(RAW_PATH.read_text(encoding="utf-8"))
        raw["scenes"] = old.get("scenes", [])

    existing = {s["id"]: s for s in raw["scenes"]}
    for scene in script["scenes"]:
        if only and scene["id"] not in only:
            continue
        print(f"[vo] {scene['id']} ...", flush=True)
        result = await synth_scene(scene, voice, rate, pitch)
        existing[scene["id"]] = result
        print(
            f"     speech ends at {result['speechEndMs']/1000:.2f}s "
            f"({len(result['words'])} words)"
        )

    raw["scenes"] = [existing[s["id"]] for s in script["scenes"] if s["id"] in existing]
    RAW_PATH.write_text(json.dumps(raw, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[vo] saved {RAW_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    asyncio.run(main())
