import type {CSSProperties, FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {MiniPerson} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {Thread} from '../components/Thread';
import {phraseAt, wordAt} from '../lib/cues';
import {float, prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

const BRAIN_PATH =
  'M -110 20 C -150 10 -160 -40 -130 -70 C -150 -110 -110 -150 -70 -140 C -55 -180 10 -190 40 -155 C 80 -185 140 -155 135 -110 C 170 -90 170 -40 140 -20 C 150 30 110 70 65 60 C 40 100 -20 100 -45 65 C -75 85 -115 65 -110 20 Z';

export const S02Definisi: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = phraseAt('definisi', 0);
  const cFokus = wordAt('definisi', 'perhatian') - 4;
  const cEnergi = wordAt('definisi', 'energi') - 4;
  const cImpuls = wordAt('definisi', 'impuls') - 4;
  const cAnak = wordAt('definisi', 'anak-anak') - 2;
  const cDewasa = wordAt('definisi', 'dewasa') - 2;

  const titleIn = springAt(frame, fps, c0 - 4, {damping: 11, stiffness: 150, mass: 0.6});
  const ribbonIn = springAt(frame, fps, c0 + 4, {damping: 13, stiffness: 160, mass: 0.6});
  const gpphIn = springAt(frame, fps, c0 + 12, {damping: 12, stiffness: 170, mass: 0.55});
  const brainIn = springAt(frame, fps, 0, {damping: 12, stiffness: 120, mass: 0.7});

  const fokusIn = springAt(frame, fps, cFokus, {damping: 12, stiffness: 170, mass: 0.55});
  const energiIn = springAt(frame, fps, cEnergi, {damping: 12, stiffness: 170, mass: 0.55});
  const impulsIn = springAt(frame, fps, cImpuls, {damping: 12, stiffness: 170, mass: 0.55});

  const anakIn = springAt(frame, fps, cAnak, {damping: 12, stiffness: 160, mass: 0.6});
  const dewasaIn = springAt(frame, fps, cDewasa, {damping: 12, stiffness: 160, mass: 0.6});

  const bob = float(frame, 6, 34);
  const brainScale = 0.82 + 0.18 * brainIn;
  const nodePulse = (cue: number) => {
    const s = springAt(frame, fps, cue, {damping: 8, stiffness: 170, mass: 0.5});
    return {scale: 0.65 + 0.35 * s, ring: prog(frame, cue, cue + 22)};
  };
  const nFokus = nodePulse(cFokus);
  const nEnergi = nodePulse(cEnergi);
  const nImpuls = nodePulse(cImpuls);

  const pillStyle = (bg: string): CSSProperties => ({
    position: 'absolute',
    height: 78,
    width: 240,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: bg,
    border: `4px solid ${COLORS.navy}`,
    borderRadius: 999,
    boxShadow: shadow(COLORS.navy, 5, 6),
    fontFamily: FONT.display,
    fontWeight: 800,
    fontSize: 34,
    letterSpacing: 0.5,
    color: COLORS.navy,
    zIndex: 6,
  });

  return (
    <AbsoluteFill>
      {/* ---------- SVG layer: brain + connectors ---------- */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none'}}
      >
        {/* connectors */}
        <Thread
          d={`M 318 668 C 352 668 352 ${734 + bob} 388 ${754 + bob}`}
          progress={prog(frame, cFokus, cFokus + 12)}
          color={COLORS.teal}
          width={7}
        />
        <Thread
          d={`M 682 618 C 640 618 622 ${658 + bob} 584 ${674 + bob}`}
          progress={prog(frame, cEnergi, cEnergi + 12)}
          color={COLORS.coral}
          width={7}
        />
        <Thread
          d={`M 682 896 C 642 896 624 ${856 + bob} 578 ${828 + bob}`}
          progress={prog(frame, cImpuls, cImpuls + 12)}
          color={COLORS.yellowDark}
          width={7}
        />

        {/* brain medallion */}
        <g
          transform={`translate(500 ${784 + bob}) scale(${brainScale})`}
          opacity={frame >= 0 ? 1 : 0}
        >
          <circle cx="10" cy="12" r="188" fill={COLORS.navy} />
          <circle cx="0" cy="0" r="188" fill={COLORS.tealLight} stroke={COLORS.navy} strokeWidth="8" />
          <circle cx="0" cy="0" r="160" fill="none" stroke="rgba(29,42,68,0.12)" strokeWidth="4" strokeDasharray="4 14" strokeLinecap="round" />

          {/* brain */}
          <g transform="scale(0.92)">
            <path d={BRAIN_PATH} fill="#FFE7DC" stroke={COLORS.navy} strokeWidth="9" strokeLinejoin="round" />
            <g fill="none" stroke={COLORS.navy} strokeWidth="6.5" strokeLinecap="round">
              <path d="M -86 -70 C -62 -92 -40 -72 -56 -46 C -70 -24 -40 -10 -20 -26" />
              <path d="M -22 -122 C 0 -146 36 -132 26 -102 C 16 -76 50 -66 66 -86" />
              <path d="M 66 -60 C 92 -46 82 -16 56 -16 C 34 -16 30 14 56 26" />
              <path d="M -92 12 C -70 32 -44 16 -56 -6" />
              <path d="M -20 50 C 0 30 26 46 16 72 C 8 90 36 96 52 82" />
              <path d="M 78 38 C 108 26 116 -6 96 -26" />
            </g>

            {/* nodes */}
            {[
              {cx: -108, cy: -18, color: COLORS.teal, n: nFokus},
              {cx: 82, cy: -104, color: COLORS.coral, n: nEnergi},
              {cx: 56, cy: 56, color: COLORS.yellow, n: nImpuls},
            ].map(({cx, cy, color, n}, i) => (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                <circle r={22 + 26 * n.ring} fill="none" stroke={color} strokeWidth="5" opacity={Math.max(0, 1 - n.ring) * 0.8} />
                <g transform={`scale(${n.scale})`}>
                  <circle r="21" fill={color} stroke={COLORS.navy} strokeWidth="5.5" />
                  <circle cx="-6" cy="-6" r="5" fill={COLORS.creamLight} opacity="0.85" />
                </g>
              </g>
            ))}
          </g>
        </g>
      </svg>

      {/* ---------- title ---------- */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 338,
          width: 840,
          textAlign: 'center',
          zIndex: 5,
          opacity: frame >= c0 - 4 ? 1 : 0,
          transform: `scale(${0.6 + 0.4 * titleIn})`,
          transformOrigin: '50% 50%',
        }}
      >
        <span
          style={{
            fontFamily: FONT.display,
            fontWeight: 800,
            fontSize: 152,
            lineHeight: 0.95,
            letterSpacing: -4,
            color: COLORS.navy,
            textShadow: `7px 8px 0 ${COLORS.coral}`,
          }}
        >
          ADHD
        </span>
      </div>

      {/* GPPH note */}
      <div
        style={{
          position: 'absolute',
          left: 742,
          top: 350,
          width: 176,
          height: 88,
          zIndex: 6,
          backgroundColor: COLORS.lavenderLight,
          border: `3px solid ${COLORS.navy}`,
          borderRadius: 16,
          boxShadow: shadow(COLORS.navy, 4, 5),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `rotate(5deg) scale(${0.4 + 0.6 * gpphIn})`,
          opacity: frame >= c0 + 12 ? 1 : 0,
        }}
      >
        <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 30, lineHeight: 1, color: COLORS.navy}}>
          GPPH
        </div>
        <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 15, color: COLORS.navy, opacity: 0.7, marginTop: 4}}>
          istilah Indonesia
        </div>
      </div>

      {/* ribbon */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 486,
          width: 840,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 6,
          opacity: frame >= c0 + 4 ? 1 : 0,
          transform: `scale(${0.6 + 0.4 * ribbonIn})`,
        }}
      >
        <div
          style={{
            height: 70,
            padding: '0 30px',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: COLORS.teal,
            color: COLORS.creamLight,
            border: `4px solid ${COLORS.navy}`,
            borderRadius: 999,
            boxShadow: shadow(COLORS.navy, 5, 6),
            fontFamily: FONT.body,
            fontWeight: 800,
            fontSize: 36,
            letterSpacing: -0.5,
            whiteSpace: 'nowrap',
          }}
        >
          Kondisi perkembangan saraf
        </div>
      </div>

      {/* three pills */}
      <div
        style={{
          ...pillStyle(COLORS.tealLight),
          left: 80,
          top: 616,
          opacity: frame >= cFokus ? 1 : 0,
          transform: `scale(${0.4 + 0.6 * fokusIn}) rotate(-2deg)`,
        }}
      >
        <span style={{width: 26, height: 26, borderRadius: '50%', backgroundColor: COLORS.teal, border: `3px solid ${COLORS.navy}`}} />
        FOKUS
      </div>
      <div
        style={{
          ...pillStyle(COLORS.coralLight),
          left: 680,
          top: 560,
          opacity: frame >= cEnergi ? 1 : 0,
          transform: `scale(${0.4 + 0.6 * energiIn}) rotate(2deg)`,
        }}
      >
        <span style={{width: 26, height: 26, borderRadius: '50%', backgroundColor: COLORS.coral, border: `3px solid ${COLORS.navy}`}} />
        ENERGI
      </div>
      <div
        style={{
          ...pillStyle(COLORS.yellowLight),
          left: 680,
          top: 850,
          opacity: frame >= cImpuls ? 1 : 0,
          transform: `scale(${0.4 + 0.6 * impulsIn}) rotate(-1.5deg)`,
        }}
      >
        <span style={{width: 26, height: 26, borderRadius: '50%', backgroundColor: COLORS.yellow, border: `3px solid ${COLORS.navy}`}} />
        IMPULS
      </div>

      {/* children & adults chips */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 1004,
          width: 840,
          display: 'flex',
          justifyContent: 'center',
          gap: 20,
          zIndex: 6,
        }}
      >
        {[
          {variant: 'kid' as const, label: 'Anak-anak', bg: COLORS.coralLight, s: anakIn, visible: frame >= cAnak},
          {variant: 'adult' as const, label: 'Dewasa', bg: COLORS.tealLight, s: dewasaIn, visible: frame >= cDewasa},
        ].map(({variant, label, bg, s, visible}) => (
          <div
            key={label}
            style={{
              height: 84,
              padding: '0 28px 0 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: COLORS.creamLight,
              border: `4px solid ${COLORS.navy}`,
              borderRadius: 999,
              boxShadow: shadow(COLORS.navy, 4, 5),
              opacity: visible ? 1 : 0,
              transform: `scale(${0.5 + 0.5 * s})`,
            }}
          >
            <MiniPerson variant={variant} size={62} bg={bg} />
            <span style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: COLORS.navy, whiteSpace: 'nowrap'}}>
              {label}
            </span>
          </div>
        ))}
      </div>

      <Sfx at={c0 - 2} name="pop" volume={0.35} />
      <Sfx at={cFokus} name="pop-low" volume={0.4} />
      <Sfx at={cEnergi} name="pop-low" volume={0.4} />
      <Sfx at={cImpuls} name="pop-low" volume={0.4} />
      <Sfx at={cAnak} name="pop" volume={0.32} />
      <Sfx at={cDewasa} name="pop" volume={0.32} />
    </AbsoluteFill>
  );
};
