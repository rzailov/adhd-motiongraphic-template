// Build captions.json + timing.ts from vo-raw.json (edge-tts word boundaries).
// Run: node scripts/build_timing.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseFile} from 'music-metadata';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const TOTAL_FRAMES = 2700; // 90 seconds
const MIN_END_HOLD = 90; // 3s minimum end card hold

const script = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'scripts', 'vo_script.json'), 'utf8'),
);
const raw = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src', 'data', 'vo-raw.json'), 'utf8'),
);

const norm = (w) => w.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');

function buildWords(rawScene) {
  const out = [];
  const ws = rawScene.words;
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    const next3 = ws.slice(i, i + 4).map((x) => norm(x.text));
    if (next3.join(' ') === 'a de ha de') {
      out.push({
        text: 'ADHD',
        startMs: w.startMs,
        endMs: ws[i + 3].startMs + ws[i + 3].durationMs,
      });
      i += 3;
      continue;
    }
    out.push({
      text: w.text,
      startMs: w.startMs,
      endMs: w.startMs + w.durationMs,
    });
  }
  return out;
}

function parsePhrase(phrase) {
  const words = [];
  let emph = false;
  let buf = '';
  const flush = () => {
    if (buf.length) {
      words.push({text: buf, emph});
      buf = '';
    }
  };
  for (const ch of phrase) {
    if (ch === '*') {
      flush();
      emph = !emph;
    } else if (/\s/.test(ch)) {
      flush();
    } else if (buf.length === 0 && /[.,!?:;)]/.test(ch) && words.length > 0) {
      // Punctuation right after a closing emphasis marker belongs to the previous word.
      words[words.length - 1].text += ch;
    } else {
      buf += ch;
    }
  }
  flush();
  return words;
}

const scenes = [];
const captionScenes = {};
let cursor = 0;
const timingErrors = [];

for (const s of script.scenes) {
  const rawScene = raw.scenes.find((r) => r.id === s.id);
  if (!rawScene) throw new Error(`Missing raw VO for ${s.id}`);
  const meta = await parseFile(path.join(ROOT, 'public', rawScene.file));
  const durationMs = Math.round(meta.format.duration * 1000);

  const words = buildWords(rawScene);
  const displayText = s.spoken.replaceAll('A De Ha De', 'ADHD');
  const spokenDisplayTokens = displayText.split(/\s+/).map(norm);
  const wordTokens = words.map((w) => norm(w.text));
  if (spokenDisplayTokens.join(' ') !== wordTokens.join(' ')) {
    timingErrors.push(
      `${s.id}: display tokens mismatch\n  spoken: ${spokenDisplayTokens.join(' ')}\n  words : ${wordTokens.join(' ')}`,
    );
  }

  // phrases
  const phrases = [];
  let wi = 0;
  for (const phrase of s.phrases) {
    const pw = parsePhrase(phrase);
    const phraseWords = [];
    for (const p of pw) {
      const w = words[wi];
      if (!w) throw new Error(`${s.id}: ran out of words at "${p.text}"`);
      if (norm(w.text) !== norm(p.text)) {
        timingErrors.push(
          `${s.id}: phrase token mismatch at word ${wi}: expected "${p.text}" but got "${w.text}"`,
        );
      }
      phraseWords.push({...w, text: p.text, emph: p.emph});
      wi++;
    }
    phrases.push({
      text: phrase.replaceAll('*', ''),
      startMs: phraseWords[0].startMs,
      endMs: phraseWords[phraseWords.length - 1].endMs,
      words: phraseWords,
    });
  }
  if (wi !== words.length) {
    timingErrors.push(`${s.id}: only ${wi}/${words.length} words covered by phrases`);
  }

  const lead = s.lead;
  const voFrames = Math.ceil((durationMs / 1000) * FPS);
  const tail = s.id === 'ajakan' ? MIN_END_HOLD : s.tail;
  const duration = lead + voFrames + tail;

  scenes.push({
    id: s.id,
    title: s.title,
    from: cursor,
    duration,
    voStart: lead,
    voFrames,
    voDurationMs: durationMs,
    audio: rawScene.file,
  });
  captionScenes[s.id] = {
    audio: rawScene.file,
    durationMs,
    words,
    phrases,
  };
  cursor += duration;
}

if (timingErrors.length) {
  console.error('Caption alignment errors:\n' + timingErrors.join('\n'));
  process.exit(1);
}

// Stretch the end-card hold so the total is exactly 2700 frames.
const overflow = cursor - TOTAL_FRAMES;
if (overflow > 0) {
  console.error(
    `Timeline is ${overflow} frames (${(overflow / FPS).toFixed(2)}s) too long. ` +
      `Increase TTS rate or shorten script. Scenes: ` +
      scenes.map((s) => `${s.id}=${s.duration}`).join(', '),
  );
  process.exit(1);
}
const last = scenes[scenes.length - 1];
last.duration += TOTAL_FRAMES - cursor;
last.endHold = last.duration - last.voStart - last.voFrames;

// Sanity check totals
const total = scenes.reduce((a, s) => a + s.duration, 0);
if (total !== TOTAL_FRAMES) throw new Error(`Total frames ${total} != ${TOTAL_FRAMES}`);

fs.writeFileSync(
  path.join(ROOT, 'src', 'data', 'captions.json'),
  JSON.stringify({fps: FPS, scenes: captionScenes}, null, 2),
);

const timingTs = `// AUTO-GENERATED by scripts/build_timing.mjs. Do not edit by hand.
export const FPS = ${FPS};
export const TOTAL_FRAMES = ${TOTAL_FRAMES};

export type SceneTiming = {
  id: string;
  title: string;
  from: number;
  duration: number;
  voStart: number;
  voFrames: number;
  voDurationMs: number;
  audio: string;
  endHold?: number;
};

export const SCENES: SceneTiming[] = ${JSON.stringify(scenes, null, 2)};

export const SCENE = Object.fromEntries(SCENES.map((s) => [s.id, s])) as Record<
  (typeof SCENES)[number]['id'],
  SceneTiming
>;
`;
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'timing.ts'), timingTs);

// ---------- SRT export ----------
const srtTime = (seconds) => {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const h = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  const r = String(ms % 1000).padStart(3, '0');
  return `${h}:${m}:${s},${r}`;
};
let srt = '';
let srtIndex = 1;
for (const s of scenes) {
  const caps = captionScenes[s.id];
  for (const p of caps.phrases) {
    const start = (s.from + s.voStart) / FPS + p.startMs / 1000;
    const end = (s.from + s.voStart) / FPS + p.endMs / 1000;
    srt += `${srtIndex}\n${srtTime(start)} --> ${srtTime(end)}\n${p.text}\n\n`;
    srtIndex++;
  }
}
fs.mkdirSync(path.join(ROOT, 'out'), {recursive: true});
fs.writeFileSync(path.join(ROOT, 'out', 'adhd-tiktok.srt'), srt, 'utf8');

const speechTotal = scenes.reduce((a, s) => a + s.voDurationMs, 0) / 1000;
console.log(
  `[timing] OK — total ${total} frames (${(total / FPS).toFixed(2)}s), VO ${speechTotal.toFixed(2)}s, end hold ${last.endHold} frames (${(last.endHold / FPS).toFixed(2)}s)`,
);
for (const s of scenes) {
  console.log(
    `  ${s.id.padEnd(9)} from ${String(s.from).padStart(4)}  dur ${String(s.duration).padStart(4)}f (${(s.duration / FPS).toFixed(1)}s)  vo ${(s.voDurationMs / 1000).toFixed(2)}s`,
  );
}
