import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENES} from '../data/timing';
import {COLORS, FONT, LAYOUT, shadow} from '../theme';
import {SparkleIcon} from './Icons';

export const Chrome: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const index = SCENES.findIndex(
    (s) => frame >= s.from && frame < s.from + s.duration,
  );
  const safeIndex = Math.max(0, index);
  const scene = SCENES[safeIndex];

  const chapterPop = spring({
    frame: Math.max(0, frame - scene.from),
    fps,
    config: {damping: 14, stiffness: 170, mass: 0.6},
  });

  const segGap = 10;
  const segW = (LAYOUT.WIDTH - segGap * (SCENES.length - 1)) / SCENES.length;
  const globalFadeIn = Math.min(1, frame / 10);

  return (
    <>
      {/* Header pill */}
      <div
        style={{
          position: 'absolute',
          left: LAYOUT.LEFT,
          top: LAYOUT.HEADER_TOP,
          width: LAYOUT.WIDTH,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 60,
          opacity: globalFadeIn,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            height: 64,
            padding: '0 24px 0 18px',
            backgroundColor: COLORS.creamLight,
            border: `3px solid ${COLORS.navy}`,
            borderRadius: 999,
            boxShadow: shadow(COLORS.navy, 4, 5),
            fontFamily: FONT.display,
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 0.4,
            color: COLORS.navy,
          }}
        >
          <SparkleIcon size={28} color={COLORS.coral} accent={COLORS.navy} strokeWidth={3.5} />
          ADHD 101
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: FONT.display,
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 2,
            color: COLORS.navy,
            transform: `scale(${0.9 + 0.1 * chapterPop})`,
            transformOrigin: '100% 50%',
            opacity: 0.72 + 0.28 * chapterPop,
          }}
        >
          <span style={{color: COLORS.coral}}>
            {String(safeIndex + 1).padStart(2, '0')}
          </span>
          <span style={{opacity: 0.45}}>/</span>
          <span>07</span>
        </div>
      </div>

      {/* Progress segments */}
      <div
        style={{
          position: 'absolute',
          left: LAYOUT.LEFT,
          top: LAYOUT.PROGRESS_Y,
          width: LAYOUT.WIDTH,
          height: 10,
          display: 'flex',
          gap: segGap,
          zIndex: 60,
          opacity: globalFadeIn,
        }}
      >
        {SCENES.map((s, i) => {
          let fill = 0;
          if (i < safeIndex) fill = 1;
          else if (i === safeIndex) fill = Math.min(1, Math.max(0, (frame - s.from) / s.duration));
          return (
            <div
              key={s.id}
              style={{
                width: segW,
                height: 10,
                borderRadius: 999,
                backgroundColor: 'rgba(29,42,68,0.13)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: COLORS.coral,
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};
