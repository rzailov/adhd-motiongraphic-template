import type {FC, ReactNode} from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {Background} from './components/Background';
import {Caption} from './components/Caption';
import {Chrome} from './components/Chrome';
import {SCENES, TOTAL_FRAMES} from './data/timing';
import {CLAMP} from './lib/anim';
import {CONTENT_SHIFT_X} from './theme';
import {S01Hook} from './scenes/S01Hook';
import {S02Definisi} from './scenes/S02Definisi';
import {S03Pola} from './scenes/S03Pola';
import {S04Fokus} from './scenes/S04Fokus';
import {S05Evaluasi} from './scenes/S05Evaluasi';
import {S06Dukungan} from './scenes/S06Dukungan';
import {S07Ajakan} from './scenes/S07Ajakan';

const SCENE_COMPONENTS: Record<string, FC> = {
  hook: S01Hook,
  definisi: S02Definisi,
  pola: S03Pola,
  fokus: S04Fokus,
  evaluasi: S05Evaluasi,
  dukungan: S06Dukungan,
  ajakan: S07Ajakan,
};

/** Music bed volume: ducks under the voice-over, swells for the end card. */
const musicVolume = (f: number) => {
  let duck = 0;
  let base = 0.2;

  for (const s of SCENES) {
    const a = s.from + s.voStart;
    const b = a + s.voFrames;
    const d = interpolate(f, [a - 8, a, b, b + 14], [0, 1, 1, 0], CLAMP);
    if (d > duck) duck = d;
    if (s.id === 'ajakan' && f > b + 10) base = 0.27;
  }

  const fade = interpolate(
    f,
    [0, 14, TOTAL_FRAMES - 26, TOTAL_FRAMES - 1],
    [0, 1, 1, 0],
    CLAMP,
  );

  return base * (1 - 0.62 * duck) * fade;
};

/** Soft dip-to-background transition between scenes. */
const SceneFade: FC<{
  children: ReactNode;
  duration: number;
  fadeIn: boolean;
  fadeOut: boolean;
}> = ({children, duration, fadeIn, fadeOut}) => {
  const frame = useCurrentFrame();
  const inOpacity = fadeIn ? interpolate(frame, [0, 7], [0, 1], CLAMP) : 1;
  const outOpacity = fadeOut
    ? interpolate(frame, [duration - 6, duration], [1, 0], CLAMP)
    : 1;
  return (
    <AbsoluteFill style={{opacity: Math.min(inOpacity, outOpacity)}}>
      {children}
    </AbsoluteFill>
  );
};

export const Video: FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: '#F7F1E3'}}>
      <Background />

      {/* Semua konten (scene, caption, chrome) digeser +40 px agar berpusat di x=540 */}
      <AbsoluteFill
        style={{
          transform: `translateX(${CONTENT_SHIFT_X}px)`,
          overflow: 'hidden',
        }}
      >
        {/* scenes */}
        {SCENES.map((s, i) => {
          const Scene = SCENE_COMPONENTS[s.id];
          return (
            <Sequence key={s.id} from={s.from} durationInFrames={s.duration}>
              <SceneFade
                duration={s.duration}
                fadeIn={i > 0}
                fadeOut={i < SCENES.length - 1}
              >
                <Scene />
              </SceneFade>
            </Sequence>
          );
        })}

        {/* overlays */}
        <Caption />
        <Chrome />
      </AbsoluteFill>

      {/* voice-over per scene */}
      {SCENES.map((s) => (
        <Sequence
          key={`vo-${s.id}`}
          from={s.from + s.voStart}
          durationInFrames={s.voFrames}
          layout="none"
        >
          <Audio src={staticFile(s.audio)} volume={1} />
        </Sequence>
      ))}

      {/* music bed */}
      <Audio src={staticFile('audio/music.wav')} volume={(f) => musicVolume(f)} />

      {/* subtle film grain/vignette would go here; kept clean for legibility */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(29,42,68,0.04) 0%, rgba(29,42,68,0) 12%, rgba(29,42,68,0) 86%, rgba(29,42,68,0.05) 100%)',
        }}
      />
      {/* keep TS aware that frame is used for potential future overlays */}
      <div style={{display: 'none'}}>{frame}</div>
    </AbsoluteFill>
  );
};
