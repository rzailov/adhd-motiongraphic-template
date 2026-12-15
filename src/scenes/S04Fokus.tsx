import type {FC} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Character} from '../components/Character';
import {ClockIcon, SparkleIcon} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {Thread} from '../components/Thread';
import {phraseAt} from '../lib/cues';
import {CLAMP, float, prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

export const S04Fokus: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = phraseAt('fokus', 0);
  const c1 = phraseAt('fokus', 1);
  const c2 = phraseAt('fokus', 2);
  const c3 = phraseAt('fokus', 3);
  const c4 = phraseAt('fokus', 4);

  // top card
  const topIn = springAt(frame, fps, 0, {damping: 14, stiffness: 130, mass: 0.7});
  const shakeEnv = interpolate(frame, [c1, c1 + 3, c1 + 12, c1 + 18], [0, 1, 1, 0], CLAMP);
  const shakeX = Math.sin(frame * 2.4) * 5 * shakeEnv;
  const dimTop = prog(frame, c2, c2 + 12);
  const topTangle = prog(frame, 8, 58);

  // pre-illustration before bottom card enters
  const preVisible = frame < c2 + 10;
  const preFade = 1 - prog(frame, c2 - 2, c2 + 8);

  // bottom card
  const bottomIn = springAt(frame, fps, c2, {damping: 14, stiffness: 120, mass: 0.75});
  const bottomVisible = frame >= c2;
  const bottomThread = prog(frame, c2 + 8, c2 + 52);

  // hyperfocus badge
  const badgeIn = springAt(frame, fps, c3, {damping: 9, stiffness: 170, mass: 0.6});
  const badgeVisible = frame >= c3;
  const badgeWobble = Math.sin(frame / 13) * 2.2;
  const footIn = springAt(frame, fps, c4, {damping: 14, stiffness: 150, mass: 0.6});
  const footVisible = frame >= c4;

  const twinkle = 0.7 + 0.3 * Math.sin(frame / 6);
  const charBob = float(frame, 4, 28);

  return (
    <AbsoluteFill>
      {/* ---------- pre illustration: "Fokus?" ---------- */}
      {preVisible ? (
        <div style={{position: 'absolute', inset: 0, zIndex: 3, opacity: preFade}}>
          <div style={{position: 'absolute', left: 250, top: 726, transform: `translateY(${charBob}px)`}}>
            <Character size={310} mood="distracted" lookX={4} lookY={-3} blink={[24, 25, 26, 90, 91, 92].includes(frame)} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 588,
              top: 764,
              width: 256,
              height: 132,
              backgroundColor: COLORS.creamLight,
              border: `4px solid ${COLORS.navy}`,
              borderRadius: 46,
              boxShadow: shadow(COLORS.navy, 6, 7),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: 66,
              letterSpacing: -1.5,
              color: COLORS.navy,
              transform: `rotate(3deg) translateY(${float(frame, 5, 30, 1)}px)`,
            }}
          >
            Fokus?
          </div>
          <div
            style={{
              position: 'absolute',
              left: 566,
              top: 900,
              width: 30,
              height: 30,
              borderRadius: '50%',
              backgroundColor: COLORS.creamLight,
              border: `4px solid ${COLORS.navy}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 540,
              top: 940,
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: COLORS.creamLight,
              border: `4px solid ${COLORS.navy}`,
            }}
          />
          {/* scattered attention dots */}
          {[0, 1, 2, 3, 4].map((i) => {
            const t = (frame + i * 17) % 60;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 120 + i * 150 + Math.sin((frame + i * 40) / 18) * 14,
                  top: 700 + ((i * 53) % 200) + Math.cos((frame + i * 20) / 22) * 12,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: [COLORS.teal, COLORS.coral, COLORS.yellow, COLORS.lavender, COLORS.teal][i],
                  opacity: Math.max(0, 0.8 - t / 80),
                }}
              />
            );
          })}
        </div>
      ) : null}

      {/* ---------- top card: Tugas monoton ---------- */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 345,
          width: 840,
          height: 300,
          zIndex: 5,
          opacity: frame >= 0 ? 1 : 0,
          transform: `translate(${shakeX}px, ${(1 - topIn) * 30 - 8 * dimTop}px) scale(${(0.92 + 0.08 * topIn) * (1 - 0.025 * dimTop)})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#EFE9DB',
            border: `4px solid ${COLORS.navy}`,
            borderRadius: 32,
            boxShadow: shadow(COLORS.navy, 7, 8),
            transform: 'rotate(-1.2deg)',
            opacity: 1 - 0.25 * dimTop,
            overflow: 'hidden',
          }}
        >
          {/* label */}
          <div
            style={{
              position: 'absolute',
              left: 26,
              top: 22,
              height: 50,
              padding: '0 18px 0 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: COLORS.creamLight,
              border: `3px solid ${COLORS.navy}`,
              borderRadius: 999,
              fontFamily: FONT.body,
              fontWeight: 800,
              fontSize: 26,
              color: COLORS.navy,
            }}
          >
            <ClockIcon size={30} accent={COLORS.mutedLight} />
            Tugas monoton
          </div>

          {/* boring checklist */}
          <div style={{position: 'absolute', left: 34, top: 104, width: 300, display: 'flex', flexDirection: 'column', gap: 20}}>
            {[190, 140, 215, 120].map((w, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    border: `3.5px solid ${COLORS.navy}`,
                    backgroundColor: i === 1 ? COLORS.mutedLight : COLORS.creamLight,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {i === 1 ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12L10 17L19 7" stroke={COLORS.navy} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </div>
                <div style={{width: w, height: 12, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.24)'}} />
              </div>
            ))}
          </div>

          {/* tangle */}
          <svg width={840} height={300} viewBox="0 0 840 300" style={{position: 'absolute', inset: 0}}>
            <Thread
              d="M 430 250 C 480 160 520 260 560 176 C 592 110 660 122 640 182 C 620 242 540 250 560 172 C 580 100 692 110 700 182 C 710 252 638 270 610 210 C 580 150 690 68 762 140 C 812 192 760 262 692 242"
              progress={topTangle}
              color={COLORS.coral}
              width={8}
              opacity={0.8}
              dot
              dotColor={COLORS.creamLight}
            />
          </svg>
        </div>
      </div>

      {/* ---------- bottom card: Hal yang menarik ---------- */}
      {bottomVisible ? (
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 678,
            width: 840,
            height: 412,
            zIndex: 6,
            opacity: bottomIn > 0.01 ? 1 : 0,
            transform: `translateY(${(1 - bottomIn) * 100}px) scale(${0.92 + 0.08 * bottomIn})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#FFE9A8',
              border: `4px solid ${COLORS.navy}`,
              borderRadius: 36,
              boxShadow: shadow(COLORS.navy, 8, 10),
              transform: 'rotate(1deg)',
              overflow: 'hidden',
            }}
          >
            {/* label */}
            <div
              style={{
                position: 'absolute',
                left: 26,
                top: 22,
                height: 50,
                padding: '0 18px 0 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: COLORS.creamLight,
                border: `3px solid ${COLORS.navy}`,
                borderRadius: 999,
                fontFamily: FONT.body,
                fontWeight: 800,
                fontSize: 26,
                color: COLORS.navy,
                zIndex: 4,
              }}
            >
              <SparkleIcon size={28} color={COLORS.coral} accent={COLORS.navy} strokeWidth={3.5} />
              Hal yang menarik
            </div>

            {/* thread spiral */}
            <svg width={840} height={412} viewBox="0 0 840 412" style={{position: 'absolute', inset: 0, zIndex: 1}}>
              <Thread
                d="M 50 352 C 150 392 300 366 344 302 C 378 252 338 190 286 218 C 244 242 260 300 312 300 C 356 300 372 262 350 232"
                progress={bottomThread}
                color={COLORS.teal}
                width={9}
                dot
                dotColor={COLORS.creamLight}
              />
            </svg>

            {/* character */}
            <div style={{position: 'absolute', left: 82, top: 74, zIndex: 2, transform: `translateY(${charBob}px)`}}>
              <Character
                size={296}
                mood={frame >= c3 ? 'happy' : 'focused'}
                lookX={6}
                lookY={4}
                blink={[c2 + 40, c2 + 41, c3 + 62, c3 + 63].includes(frame)}
              />
            </div>

            {/* book / canvas */}
            <div
              style={{
                position: 'absolute',
                left: 190,
                top: 318,
                width: 210,
                height: 78,
                zIndex: 3,
                backgroundColor: COLORS.creamLight,
                border: `4px solid ${COLORS.navy}`,
                borderRadius: 16,
                boxShadow: shadow(COLORS.navy, 4, 5),
                transform: 'rotate(-4deg)',
                boxSizing: 'border-box',
                padding: '12px 14px',
              }}
            >
              <div style={{height: 7, width: 110, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.3)', marginBottom: 10}} />
              <div style={{height: 7, width: 150, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.2)', marginBottom: 10}} />
              <div style={{height: 7, width: 80, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.2)'}} />
              <div style={{position: 'absolute', right: 16, top: 16, transform: 'rotate(12deg)'}}>
                <SparkleIcon size={34} color={COLORS.coral} accent={COLORS.navy} strokeWidth={4} />
              </div>
            </div>

            {/* sparkles */}
            <div style={{position: 'absolute', left: 428, top: 78, zIndex: 3, transform: `scale(${twinkle}) rotate(${frame * 0.5}deg)`}}>
              <SparkleIcon size={48} color={COLORS.coral} accent={COLORS.navy} />
            </div>
            <div style={{position: 'absolute', left: 760, top: 96, zIndex: 3, transform: `scale(${1.25 - twinkle * 0.35}) rotate(${-frame * 0.7}deg)`}}>
              <SparkleIcon size={36} color={COLORS.teal} accent={COLORS.navy} />
            </div>

            {/* hyperfocus badge */}
            <div
              style={{
                position: 'absolute',
                left: 408,
                top: 130,
                zIndex: 5,
                opacity: badgeVisible ? 1 : 0,
                transform: `rotate(${-4 + badgeWobble}deg) scale(${0.45 + 0.55 * badgeIn})`,
                transformOrigin: '50% 50%',
              }}
            >
              <div
                style={{
                  height: 112,
                  padding: '0 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: COLORS.coral,
                  border: `4px solid ${COLORS.navy}`,
                  borderRadius: 28,
                  boxShadow: shadow(COLORS.navy, 7, 8),
                  fontFamily: FONT.display,
                  fontWeight: 800,
                  fontSize: 56,
                  letterSpacing: -1.5,
                  color: COLORS.creamLight,
                  whiteSpace: 'nowrap',
                }}
              >
                Hiperfokus*
              </div>
            </div>

            {/* footnote */}
            <div
              style={{
                position: 'absolute',
                left: 390,
                top: 330,
                width: 420,
                zIndex: 5,
                textAlign: 'right',
                fontFamily: FONT.body,
                fontWeight: 700,
                fontSize: 27,
                letterSpacing: -0.4,
                color: COLORS.navy,
                opacity: footVisible ? 0.85 * footIn : 0,
                transform: `translateY(${(1 - footIn) * 10}px)`,
              }}
            >
              *bukan patokan diagnosis
            </div>

            {/* small floating stars */}
            {[
              {left: 742, top: 286, size: 24, color: COLORS.coral, phase: 0},
              {left: 400, top: 60, size: 20, color: COLORS.teal, phase: 1.4},
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: s.left,
                  top: s.top + float(frame + i * 30, 6, 26),
                  zIndex: 3,
                  transform: `scale(${0.8 + 0.25 * Math.sin(frame / 7 + s.phase)})`,
                }}
              >
                <SparkleIcon size={s.size} color={s.color} accent={COLORS.navy} strokeWidth={4} />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <Sfx at={c0 - 2} name="pop" volume={0.32} />
      <Sfx at={c1} name="pop-low" volume={0.3} />
      <Sfx at={c2 - 6} name="whoosh" volume={0.2} />
      <Sfx at={c2} name="pop" volume={0.4} />
      <Sfx at={c3} name="chime" volume={0.32} />
      <Sfx at={c4} name="tick" volume={0.35} />
    </AbsoluteFill>
  );
};
