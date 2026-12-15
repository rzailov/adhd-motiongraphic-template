import type {CSSProperties} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENES} from '../data/timing';
import {CAPTIONS} from '../lib/cues';
import {COLORS, FONT, LAYOUT} from '../theme';

/**
 * TikTok-style burned-in captions: one phrase at a time, big bold type,
 * key words marked with a warm highlighter. Phrase timing comes from
 * edge-tts word boundaries (see scripts/build_timing.mjs).
 */
export const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scene = SCENES.find(
    (s) => frame >= s.from && frame < s.from + s.duration,
  );
  if (!scene) return null;

  const caps = CAPTIONS.scenes[scene.id];
  const local = frame - scene.from;
  const ms = ((local - scene.voStart) / fps) * 1000;
  const phrases = caps.phrases;

  let idx = -1;
  for (let i = 0; i < phrases.length; i++) {
    if (ms >= phrases[i].startMs - 70) idx = i;
    else break;
  }
  if (idx < 0) return null;

  const phrase = phrases[idx];
  if (ms > phrase.endMs + 420) return null;

  const phraseStart = scene.voStart + Math.round((phrase.startMs / 1000) * fps) - 1;
  const appear = Math.max(0, local - phraseStart);
  const s = spring({
    frame: appear,
    fps,
    config: {damping: 15, stiffness: 190, mass: 0.55},
  });
  const opacity = Math.min(1, Math.max(0, (local - phraseStart + 1) / 3));
  const scale = 0.88 + 0.12 * s;
  const fontSize =
    phrase.text.length > 44 ? 50 : phrase.text.length > 36 ? 54 : phrase.text.length > 28 ? 58 : 63;

  return (
    <div
      style={{
        position: 'absolute',
        left: LAYOUT.LEFT,
        top: LAYOUT.CAPTION_TOP,
        width: LAYOUT.WIDTH,
        height: LAYOUT.CAPTION_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          textAlign: 'center',
          fontFamily: FONT.body,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.16,
          letterSpacing: -1.2,
          color: COLORS.navy,
          opacity,
          transform: `translateY(${(1 - s) * 16}px) scale(${scale})`,
          transformOrigin: '50% 50%',
          textWrap: 'balance',
        } as CSSProperties}
      >
        {phrase.words.map((w, i) => {
          const emph = Boolean(w.emph);
          const active = ms >= w.startMs - 40 && ms <= w.endMs + 50;
          return (
            <span
              key={`${i}-${w.text}`}
              style={{
                display: 'inline-block',
                padding: emph ? '0 13px' : '0 5px',
                margin: emph ? '3px 4px' : '3px 0',
                borderRadius: 16,
                backgroundColor: emph ? COLORS.yellow : 'transparent',
                boxShadow: emph ? '0 4px 0 rgba(29,42,68,0.16)' : 'none',
                transform: active && !emph ? 'translateY(-3px)' : 'none',
                color: COLORS.navy,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
