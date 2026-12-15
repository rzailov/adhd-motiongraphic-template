import type {FC, ReactNode} from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Character} from '../components/Character';
import {ClockIcon, FocusIcon, ImpulseIcon, PhoneIcon, SparkleIcon} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {StickyNote} from '../components/StickyNote';
import {Thread} from '../components/Thread';
import {wordAt} from '../lib/cues';
import {CLAMP, float, prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

const Chip: FC<{
  left: number;
  top: number;
  rotate: number;
  bg: string;
  icon: ReactNode;
  text: string;
  scale: number;
  opacity: number;
  zIndex?: number;
}> = ({left, top, rotate, bg, icon, text, scale, opacity, zIndex = 8}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      zIndex,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 70,
      padding: '0 20px 0 14px',
      backgroundColor: bg,
      border: `3px solid ${COLORS.navy}`,
      borderRadius: 999,
      boxShadow: shadow(COLORS.navy, 4, 5),
      fontFamily: FONT.body,
      fontWeight: 800,
      fontSize: 30,
      color: COLORS.navy,
      whiteSpace: 'nowrap',
      opacity,
      transform: `rotate(${rotate}deg) scale(${scale})`,
      transformOrigin: '50% 50%',
    }}
  >
    {icon}
    {text}
  </div>
);

export const S01Hook: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const fFokus = wordAt('hook', 'fokus');
  const fTeralih = wordAt('hook', 'teralih');
  const fMenunda = wordAt('hook', 'menunda');
  const fBukan = wordAt('hook', 'bukan');
  const fMalas = wordAt('hook', 'malas');

  // --- sticky note "MALAS?" ---
  const noteIn = springAt(frame, fps, 0, {damping: 12, stiffness: 160, mass: 0.6});
  const shrink = springAt(frame, fps, fBukan, {damping: 15, stiffness: 120, mass: 0.7});
  const strike = prog(frame, fMalas - 14, fMalas + 2);
  const noteScale = (0.62 + 0.38 * noteIn) * (1 - 0.38 * shrink);
  const noteX = 100 - 10 * shrink;
  const noteY = 352 - 12 * shrink;
  const noteRot = -4 - 3 * shrink;

  // --- "ADHD?" card ---
  const adhdIn = springAt(frame, fps, fBukan + 4, {damping: 11, stiffness: 150, mass: 0.6});
  const adhdVisible = frame >= fBukan + 4;
  const adhdWobble = Math.sin(frame / 14) * 1.6;

  // --- chips ---
  const chipFokus = springAt(frame, fps, fFokus - 4, {damping: 12, stiffness: 160, mass: 0.6});
  const chipTeralih = springAt(frame, fps, fTeralih - 4, {damping: 12, stiffness: 160, mass: 0.6});
  const chipMenunda = springAt(frame, fps, fMenunda - 4, {damping: 12, stiffness: 160, mass: 0.6});

  // --- character ---
  const look = interpolate(
    frame,
    [0, fTeralih - 5, fTeralih + 3, fMenunda - 5, fMenunda + 3, fBukan - 2, fBukan + 4],
    [0, 0, 8, 8, -8, -8, 0],
    CLAMP,
  );
  const lookY = interpolate(frame, [fBukan - 2, fBukan + 4], [0, -4], CLAMP);
  const blink = [56, 57, 58, 182, 183, 184].includes(frame);
  const mood = frame >= fBukan ? 'hopeful' : 'distracted';
  const breathe = float(frame, 2.5, 22);

  // phone buzz
  const buzzEnv = interpolate(
    frame,
    [fTeralih - 6, fTeralih - 2, fTeralih + 16, fTeralih + 24],
    [0, 1, 1, 0],
    CLAMP,
  );
  const phoneRot = 7 + Math.sin(frame * 2.1) * 4 * buzzEnv;
  const badge = springAt(frame, fps, fTeralih, {damping: 9, stiffness: 200, mass: 0.5});

  const threadProgress = prog(frame, 4, 108);
  const sparklePulse = 0.75 + 0.25 * Math.sin(frame / 7);

  return (
    <AbsoluteFill>
      {/* signature thread behind the character */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none'}}
      >
        <Thread
          d="M 250 900 C 90 790 140 596 300 598 C 420 600 430 700 500 690 C 580 680 640 560 780 600 C 900 640 870 760 760 780 C 660 800 600 860 690 900"
          progress={threadProgress}
          color={COLORS.coral}
          width={10}
          dot
        />
      </svg>

      {/* sticky note MALAS? */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          zIndex: 6,
          transform: `translate(${noteX}px, ${noteY}px) rotate(${noteRot}deg) scale(${noteScale})`,
          transformOrigin: '0 0',
        }}
      >
        <StickyNote
          width={500}
          height={200}
          color={COLORS.yellow}
          rotate={0}
          style={{position: 'relative', overflow: 'hidden'}}
        >
          <div
            style={{
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: 128,
              letterSpacing: -3,
              color: COLORS.navy,
              lineHeight: 1,
              paddingBottom: 8,
            }}
          >
            MALAS?
          </div>
          <svg
            width={500}
            height={200}
            viewBox="0 0 500 200"
            style={{position: 'absolute', inset: 0}}
          >
            <Thread
              d="M 42 166 L 462 42"
              progress={strike}
              color={COLORS.coralDark}
              width={16}
            />
          </svg>
        </StickyNote>
      </div>

      {/* ADHD? card */}
      {adhdVisible ? (
        <div
          style={{
            position: 'absolute',
            left: 468,
            top: 356,
            zIndex: 7,
            opacity: adhdIn > 0.01 ? 1 : 0,
            transform: `scale(${0.5 + 0.5 * adhdIn}) rotate(${2.2 + adhdWobble}deg)`,
            transformOrigin: '50% 50%',
          }}
        >
          <StickyNote
            width={432}
            height={186}
            color={COLORS.teal}
            rotate={0}
            tape={false}
            style={{position: 'relative'}}
          >
            <div
              style={{
                fontFamily: FONT.display,
                fontWeight: 800,
                fontSize: 102,
                letterSpacing: -2,
                color: COLORS.creamLight,
                lineHeight: 1,
                paddingBottom: 10,
              }}
            >
              ADHD?
            </div>
          </StickyNote>
        </div>
      ) : null}

      {/* sparkles around the ADHD card */}
      {adhdVisible ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: 902,
              top: 318,
              zIndex: 8,
              transform: `scale(${sparklePulse}) rotate(${frame * 0.6}deg)`,
            }}
          >
            <SparkleIcon size={54} color={COLORS.coral} accent={COLORS.navy} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 430,
              top: 540,
              zIndex: 8,
              transform: `scale(${1.2 - sparklePulse * 0.4}) rotate(${-frame * 0.8}deg)`,
            }}
          >
            <SparkleIcon size={38} color={COLORS.yellow} accent={COLORS.navy} />
          </div>
        </>
      ) : null}

      {/* character behind desk */}
      <div
        style={{
          position: 'absolute',
          left: 310,
          top: 612,
          zIndex: 3,
          transform: `translateY(${breathe}px)`,
        }}
      >
        <Character size={380} mood={mood} lookX={look} lookY={lookY} blink={blink} />
      </div>

      {/* chips */}
      <Chip
        left={604}
        top={628}
        rotate={2}
        bg={COLORS.tealLight}
        icon={<FocusIcon size={36} accent={COLORS.teal} />}
        text="Sulit fokus?"
        scale={0.5 + 0.5 * chipFokus}
        opacity={frame >= fFokus - 4 ? 1 : 0}
      />
      <Chip
        left={594}
        top={788}
        rotate={-2}
        bg={COLORS.coralLight}
        icon={<ImpulseIcon size={34} accent={COLORS.coral} />}
        text="Mudah teralih?"
        scale={0.5 + 0.5 * chipTeralih}
        opacity={frame >= fTeralih - 4 ? 1 : 0}
      />
      <Chip
        left={88}
        top={660}
        rotate={-3}
        bg={COLORS.yellowLight}
        icon={<ClockIcon size={36} accent={COLORS.yellow} />}
        text="Sering menunda?"
        scale={0.5 + 0.5 * chipMenunda}
        opacity={frame >= fMenunda - 4 ? 1 : 0}
      />

      {/* desk */}
      <div
        style={{
          position: 'absolute',
          left: 92,
          top: 930,
          width: 816,
          height: 54,
          zIndex: 5,
          backgroundColor: COLORS.wood,
          border: `5px solid ${COLORS.navy}`,
          borderRadius: 26,
          boxShadow: shadow(COLORS.navy, 0, 8),
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 116,
          top: 978,
          width: 768,
          height: 62,
          zIndex: 5,
          backgroundColor: COLORS.woodDark,
          border: `5px solid ${COLORS.navy}`,
          borderTop: 'none',
          borderRadius: '0 0 26px 26px',
        }}
      />

      {/* notebook + pencil */}
      <div
        style={{
          position: 'absolute',
          left: 146,
          top: 878,
          width: 214,
          height: 96,
          zIndex: 7,
          backgroundColor: COLORS.creamLight,
          border: `4px solid ${COLORS.navy}`,
          borderRadius: 14,
          boxShadow: shadow(COLORS.navy, 4, 5),
          transform: 'rotate(-4deg)',
          boxSizing: 'border-box',
          padding: '16px 18px',
        }}
      >
        <div style={{height: 6, width: 120, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.28)', marginBottom: 12}} />
        <div style={{height: 6, width: 160, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.18)', marginBottom: 12}} />
        <div style={{height: 6, width: 96, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.18)'}} />
        {/* pencil */}
        <div
          style={{
            position: 'absolute',
            right: 22,
            top: 44,
            width: 120,
            height: 14,
            borderRadius: 4,
            backgroundColor: COLORS.coral,
            border: `3px solid ${COLORS.navy}`,
            transform: 'rotate(-28deg)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: -18,
              top: -3,
              width: 0,
              height: 0,
              borderTop: '7px solid transparent',
              borderBottom: '7px solid transparent',
              borderLeft: `20px solid ${COLORS.yellow}`,
            }}
          />
        </div>
      </div>

      {/* mug with steam */}
      <div style={{position: 'absolute', left: 392, top: 872, zIndex: 7}}>
        <svg width="96" height="124" viewBox="0 0 96 124" style={{overflow: 'visible'}}>
          <path
            d="M30 30C24 20 36 16 30 4"
            stroke={COLORS.navy}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
            transform={`translate(${Math.sin(frame / 16) * 3} ${-Math.sin(frame / 12) * 3})`}
          />
          <path
            d="M52 30C46 20 58 16 52 4"
            stroke={COLORS.navy}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity="0.35"
            transform={`translate(${Math.cos(frame / 15) * 3} ${-Math.cos(frame / 13) * 3})`}
          />
          <rect x="10" y="36" width="62" height="62" rx="18" fill={COLORS.lavender} stroke={COLORS.navy} strokeWidth="5" />
          <path d="M72 50H80C90 50 90 78 80 78H72" fill="none" stroke={COLORS.navy} strokeWidth="6" strokeLinecap="round" />
          <path d="M22 58H60" stroke={COLORS.creamLight} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        </svg>
      </div>

      {/* phone */}
      <div
        style={{
          position: 'absolute',
          left: 702,
          top: 840,
          width: 92,
          height: 152,
          zIndex: 8,
          backgroundColor: COLORS.navy,
          borderRadius: 20,
          border: `4px solid ${COLORS.navy}`,
          boxShadow: shadow(COLORS.navy, 4, 6),
          transform: `rotate(${phoneRot}deg)`,
          transformOrigin: '50% 80%',
          boxSizing: 'border-box',
          padding: 8,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 12,
            backgroundColor: COLORS.tealLight,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <div style={{width: 34, height: 8, borderRadius: 99, backgroundColor: COLORS.teal}} />
          <div style={{width: 46, height: 8, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.25)'}} />
          <div style={{width: 28, height: 8, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.18)'}} />
        </div>
        {/* notification badge */}
        <div
          style={{
            position: 'absolute',
            right: -18,
            top: -18,
            width: 46,
            height: 46,
            borderRadius: '50%',
            backgroundColor: COLORS.coral,
            border: `3px solid ${COLORS.navy}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT.display,
            fontWeight: 800,
            fontSize: 26,
            color: COLORS.creamLight,
            transform: `scale(${frame >= fTeralih ? 0.4 + 0.6 * badge : 0})`,
          }}
        >
          3
        </div>
      </div>

      {/* tiny focus dots drifting near the notebook */}
      {[0, 1, 2].map((i) => {
        const t = (frame + i * 22) % 70;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 300 + i * 26 + Math.sin((frame + i * 30) / 20) * 10,
              top: 840 - t * 0.9,
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: [COLORS.teal, COLORS.coral, COLORS.yellow][i],
              opacity: Math.max(0, 1 - t / 70) * 0.8,
              zIndex: 4,
            }}
          />
        );
      })}

      <Sfx at={fFokus - 2} name="pop" volume={0.35} />
      <Sfx at={fTeralih - 2} name="pop-low" volume={0.4} />
      <Sfx at={fMenunda - 2} name="pop" volume={0.35} />
      <Sfx at={fMalas - 16} name="whoosh" volume={0.22} />
      <Sfx at={fMalas - 12} name="paper" volume={0.5} />
      <Sfx at={fBukan + 4} name="pop" volume={0.45} />
      <Sfx at={fBukan + 8} name="chime" volume={0.3} />
    </AbsoluteFill>
  );
};
