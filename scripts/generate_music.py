"""Synthesize a warm, lyric-free lo-fi instrumental bed (90s) and UI sound effects.

Everything is generated with NumPy, so the result is 100% original and royalty-free.
Run: python scripts/generate_music.py
"""

from __future__ import annotations

import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
MUSIC_DIR = ROOT / "public" / "audio"
SFX_DIR = MUSIC_DIR / "sfx"
SR = 44100
DURATION = 90.2
BPM = 90.0
BEAT = 60.0 / BPM


def midi(note: int) -> float:
    return 440.0 * 2 ** ((note - 69) / 12)


def note(name: str) -> int:
    names = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}
    pitch, octave = name[:-1], int(name[-1])
    return 12 * (octave + 1) + names[pitch]


def env_adsr(n: int, a: float, d: float, s: float, r: float, sr: int = SR) -> np.ndarray:
    a_n, d_n, r_n = int(a * sr), int(d * sr), int(r * sr)
    s_n = max(0, n - a_n - d_n - r_n)
    env = np.concatenate(
        [
            np.linspace(0, 1, max(a_n, 1), endpoint=False),
            np.linspace(1, s, max(d_n, 1), endpoint=False),
            np.full(s_n, s),
            np.linspace(s, 0, max(r_n, 1)),
        ]
    )
    return env[:n] if len(env) >= n else np.pad(env, (0, n - len(env)))


def add(buf: np.ndarray, start_s: float, sig: np.ndarray, pan: float = 0.0, gain: float = 1.0) -> None:
    i = int(round(start_s * SR))
    if i < 0:
        sig = sig[-i:]
        i = 0
    if i >= len(buf):
        return
    n = min(len(sig), len(buf) - i)
    left = np.sqrt((1 - pan) / 2)
    right = np.sqrt((1 + pan) / 2)
    buf[i : i + n, 0] += sig[:n] * gain * left
    buf[i : i + n, 1] += sig[:n] * gain * right


def epiano(freq: float, dur: float, bright: float = 1.0) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    attack = np.minimum(t / 0.012, 1.0)
    decay = np.exp(-t / 1.15)
    body = (
        np.sin(2 * np.pi * freq * t)
        + 0.32 * bright * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t / 0.55)
        + 0.12 * bright * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t / 0.35)
        + 0.05 * np.sin(2 * np.pi * 4.01 * freq * t) * np.exp(-t / 0.25)
    )
    # subtle chorus / tremolo
    body *= 1 + 0.04 * np.sin(2 * np.pi * 0.7 * t)
    release = np.minimum((dur - t) / 0.25, 1.0)
    return body * attack * decay * np.clip(release, 0, 1)


def pad_note(freq: float, dur: float) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    sig = (
        np.sin(2 * np.pi * freq * t)
        + 0.5 * np.sin(2 * np.pi * freq * 1.003 * t + 0.4)
        + 0.22 * np.sin(2 * np.pi * 2 * freq * t + 1.1)
    )
    env = env_adsr(len(t), 1.0, 0.8, 0.75, 1.2)
    return sig * env


def bass_note(freq: float, dur: float) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    env = env_adsr(len(t), 0.02, 0.25, 0.6, 0.2)
    sig = np.sin(2 * np.pi * freq * t) + 0.18 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t / 0.4)
    return sig * env


def kick(dur: float = 0.32) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    freq = 46 + 70 * np.exp(-t / 0.035)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * np.exp(-t / 0.11) * np.minimum(t / 0.004, 1.0)


def shaker(dur: float = 0.09, seed: int = 0) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    # high-pass: difference twice
    noise = np.diff(noise, prepend=0)
    noise = np.diff(noise, prepend=0)
    env = np.exp(-t / 0.025) * np.minimum(t / 0.004, 1.0)
    return noise * env


def rim(dur: float = 0.12) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    sig = 0.6 * np.sin(2 * np.pi * 1850 * t) + 0.4 * np.sin(2 * np.pi * 920 * t)
    return sig * np.exp(-t / 0.018)


def reverb(sig: np.ndarray, taps: list[tuple[float, float]]) -> np.ndarray:
    out = sig.copy()
    for delay_s, gain in taps:
        d = int(delay_s * SR)
        if d < len(sig):
            out[d:] += sig[:-d] * gain
    return out


def build_music() -> None:
    n = int(DURATION * SR)
    mix = np.zeros((n, 2), dtype=np.float64)

    # Warm progression in C major: Cmaj7 | Am7 | Fmaj7 | G6
    progression = [
        {"bass": "C2", "chord": ["C3", "G3", "B3", "E4", "G4"], "arp": ["C4", "E4", "G4", "B4", "E5", "B4", "G4", "E4"]},
        {"bass": "A1", "chord": ["A2", "E3", "G3", "C4", "E4"], "arp": ["A3", "C4", "E4", "G4", "C5", "G4", "E4", "C4"]},
        {"bass": "F1", "chord": ["F2", "C3", "E3", "A3", "C4"], "arp": ["F3", "A3", "C4", "E4", "A4", "E4", "C4", "A3"]},
        {"bass": "G1", "chord": ["G2", "D3", "E3", "B3", "D4"], "arp": ["G3", "B3", "D4", "E4", "B4", "E4", "D4", "B3"]},
    ]

    chord_len = 4 * BEAT  # 4 beats per chord
    total_chords = int(np.ceil(DURATION / chord_len))

    for ci in range(total_chords):
        chord = progression[ci % len(progression)]
        start = ci * chord_len
        # pad
        for idx, name in enumerate(chord["chord"]):
            sig = pad_note(midi(note(name)), chord_len + 1.6)
            add(mix, start - 0.35, sig, pan=(-0.45 + 0.22 * idx), gain=0.045)
        # bass on beat 1 and a soft one on beat 3
        add(mix, start, bass_note(midi(note(chord["bass"])), BEAT * 1.9), pan=0.0, gain=0.16)
        add(mix, start + 2 * BEAT, bass_note(midi(note(chord["bass"])), BEAT * 1.6), pan=0.0, gain=0.10)
        # electric piano arpeggio (8th notes) with gentle humanization
        rng = np.random.default_rng(1000 + ci)
        for ai, name in enumerate(chord["arp"]):
            t = start + ai * BEAT / 2 + rng.uniform(-0.006, 0.006)
            vel = 0.11 if ai % 2 == 0 else 0.075
            sig = epiano(midi(note(name) + 12), 2.2, bright=0.85)
            add(mix, t, sig, pan=(-0.28 if ai % 2 == 0 else 0.28), gain=vel)
        # sparse high melody note every other chord (adds warmth / movement)
        if ci % 2 == 1:
            top = chord["arp"][4]
            sig = epiano(midi(note(top) + 12), 2.6, bright=0.55)
            add(mix, start + 1.5 * BEAT, sig, pan=0.12, gain=0.055)

    # drums: soft and sparse
    total_beats = int(DURATION / BEAT)
    for b in range(total_beats):
        t = b * BEAT
        if b % 4 == 0 or b % 4 == 2:
            add(mix, t, kick(), pan=0.0, gain=0.15)
        if b % 4 == 2:
            add(mix, t, shaker(0.12, b), pan=0.35, gain=0.018)
        if b % 2 == 1:
            add(mix, t, shaker(0.07, b + 7), pan=-0.3, gain=0.013)
            add(mix, t, rim(), pan=0.2, gain=0.016)
        # 8th-note shaker very quietly
        add(mix, t + BEAT / 2, shaker(0.05, b + 99), pan=-0.25, gain=0.008)

    # gentle stereo spread + reverb taps
    wet = mix.copy()
    for ch in range(2):
        wet[:, ch] = reverb(mix[:, ch], [(0.19, 0.16), (0.37, 0.10), (0.61, 0.06)])
    mix = 0.55 * mix + 0.45 * wet

    # warmth: gentle low-pass (moving average) + soft saturation
    kernel = np.ones(9) / 9
    for ch in range(2):
        mix[:, ch] = np.convolve(mix[:, ch], kernel, mode="same")
    mix = np.tanh(mix * 1.6) / 1.6

    # fade in / out
    t = np.arange(n) / SR
    fade = np.clip(t / 1.2, 0, 1) * np.clip((DURATION - t) / 3.0, 0, 1)
    mix *= fade[:, None]

    peak = np.max(np.abs(mix))
    mix = mix / peak * 0.72
    write_wav(MUSIC_DIR / "music.wav", mix)
    print(f"[music] wrote music.wav ({DURATION:.1f}s, peak {peak:.2f})")


def write_wav(path: Path, stereo: np.ndarray, sr: int = SR) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm = np.clip(stereo, -1, 1)
    data = (pcm * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(data.tobytes())


def write_mono(path: Path, mono: np.ndarray, sr: int = SR, gain: float = 1.0) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm = np.clip(mono * gain, -1, 1)
    data = (pcm * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(data.tobytes())


def build_sfx() -> None:
    rng = np.random.default_rng(42)

    # pop — short friendly blip
    t = np.arange(int(0.16 * SR)) / SR
    f = 480 + 520 * (1 - np.exp(-t / 0.03))
    pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.045) * np.minimum(t / 0.003, 1)
    write_mono(SFX_DIR / "pop.wav", pop, gain=0.55)

    # pop-low — softer variant for secondary elements
    t = np.arange(int(0.18 * SR)) / SR
    f = 300 + 240 * (1 - np.exp(-t / 0.035))
    pop_low = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.06) * np.minimum(t / 0.004, 1)
    write_mono(SFX_DIR / "pop-low.wav", pop_low, gain=0.5)

    # whoosh — filtered noise sweep
    dur = 0.55
    t = np.arange(int(dur * SR)) / SR
    noise = rng.standard_normal(len(t))
    kernel = np.ones(24) / 24
    low = np.convolve(noise, kernel, mode="same")
    high = noise - low
    sweep = np.clip(t / dur, 0, 1)
    sig = (high * (1 - sweep) + low * sweep * 2.2) * np.sin(np.pi * sweep) ** 1.6
    write_mono(SFX_DIR / "whoosh.wav", sig, gain=0.45)

    # stamp — soft thud
    t = np.arange(int(0.38 * SR)) / SR
    f = 62 + 90 * np.exp(-t / 0.025)
    thud = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.075)
    click = rng.standard_normal(len(t)) * np.exp(-t / 0.012) * 0.25
    write_mono(SFX_DIR / "stamp.wav", thud + click, gain=0.7)

    # chime — warm bell for positive moments
    t = np.arange(int(1.6 * SR)) / SR
    chime = np.zeros_like(t)
    for i, f in enumerate([659.25, 987.77, 1318.51]):
        chime += np.sin(2 * np.pi * f * t) * np.exp(-t / (0.55 - 0.1 * i)) * (0.5 - 0.1 * i)
        chime += 0.25 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t / 0.18) * (0.4 - 0.08 * i)
    chime *= np.minimum(t / 0.004, 1)
    write_mono(SFX_DIR / "chime.wav", chime, gain=0.38)

    # paper — tiny paper flick
    t = np.arange(int(0.22 * SR)) / SR
    noise = rng.standard_normal(len(t))
    noise = np.diff(noise, prepend=0)
    env = (np.exp(-((t - 0.03) ** 2) / 0.0004) + 0.6 * np.exp(-((t - 0.11) ** 2) / 0.0012))
    write_mono(SFX_DIR / "paper.wav", noise * env, gain=0.22)

    # tick — subtle marker
    t = np.arange(int(0.06 * SR)) / SR
    tick = np.sin(2 * np.pi * 1250 * t) * np.exp(-t / 0.012)
    write_mono(SFX_DIR / "tick.wav", tick, gain=0.32)

    print("[sfx] wrote pop, pop-low, whoosh, stamp, chime, paper, tick")


if __name__ == "__main__":
    build_music()
    build_sfx()
