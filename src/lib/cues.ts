import captionsJson from '../data/captions.json';
import {SCENE} from '../data/timing';

type CapWord = {text: string; startMs: number; endMs: number; emph?: boolean};
type CapPhrase = {text: string; startMs: number; endMs: number; words: CapWord[]};
type CapScene = {audio: string; durationMs: number; words: CapWord[]; phrases: CapPhrase[]};

export const CAPTIONS = captionsJson as unknown as {
  fps: number;
  scenes: Record<string, CapScene>;
};

const FPS = 30;

const clean = (w: string) =>
  w.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');

/** Local frame (relative to scene start) when phrase `index` starts being spoken. */
export const phraseAt = (sceneId: string, index: number, offset = 0) => {
  const scene = SCENE[sceneId];
  const phrase = CAPTIONS.scenes[sceneId].phrases[index];
  if (!phrase) throw new Error(`No phrase ${index} in ${sceneId}`);
  return scene.voStart + Math.round((phrase.startMs / 1000) * FPS) + offset;
};

/** Local frame (relative to scene start) when a word starts being spoken. */
export const wordAt = (
  sceneId: string,
  word: string,
  occurrence = 0,
  offset = 0,
) => {
  const scene = SCENE[sceneId];
  const target = clean(word);
  let count = 0;
  for (const w of CAPTIONS.scenes[sceneId].words) {
    if (clean(w.text) === target) {
      if (count === occurrence) {
        return scene.voStart + Math.round((w.startMs / 1000) * FPS) + offset;
      }
      count++;
    }
  }
  throw new Error(`Word "${word}" (#${occurrence}) not found in scene ${sceneId}`);
};
