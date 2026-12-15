import type {CSSProperties, FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Character} from '../components/Character';
import {
  ChecklistIcon,
  HeartIcon,
  PillIcon,
  SlidersIcon,
  SparkleIcon,
} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {Thread} from '../components/Thread';
import {phraseAt} from '../lib/cues';
import {float, prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

type SupportCard = {
  title: string;
  desc: string;
  bg: string;
  accent: string;
  icon: ReactNode;
  at: number;
  x: number;
  y: number;
  rotate: number;
  highlightDescAt?: number;
};

export const S06Dukungan: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = phraseAt('dukungan', 0);
  const c1 = phraseAt('dukungan', 1);
  const c2 = phraseAt('dukungan', 2);
  const c3 = phraseAt('dukungan', 3);
  const c4 = phraseAt('dukungan', 4);
  const c5 = phraseAt('dukungan', 5);
  const c6 = phraseAt('dukungan', 6);

  const headIn = springAt(frame, fps, c0 - 4, {damping: 12, stiffness: 150, mass: 0.6});
  const charIn = springAt(frame, fps, 0, {damping: 13, stiffness: 130, mass: 0.7});
  const netA = prog(frame, 4, 52);
  const netB = prog(frame, 18, 66);
  const glow = springAt(frame, fps, c5, {damping: 12, stiffness: 140, mass: 0.7});
  const bob = float(frame, 5, 30);

  const cards: SupportCard[] = [
    {
      title: 'Dukungan perilaku',
      desc: 'Terapi & pendampingan',
      bg: COLORS.tealLight,
      accent: COLORS.teal,
      icon: <HeartIcon size={48} accent={COLORS.creamLight} color={COLORS.navy} />,
      at: c1,
      x: 80,
      y: 668,
      rotate: -1.4,
    },
    {
      title: 'Penyesuaian lingkungan',
      desc: 'Di sekolah & tempat kerja',
      bg: COLORS.coralLight,
      accent: COLORS.coral,
      icon: <SlidersIcon size={48} accent={COLORS.creamLight} color={COLORS.navy} />,
      at: c1 + 10,
      x: 510,
      y: 668,
      rotate: 1.2,
      highlightDescAt: c2,
    },
    {
      title: 'Keterampilan mengatur diri',
      desc: 'Struktur & rutinitas harian',
      bg: COLORS.yellowLight,
      accent: COLORS.yellow,
      icon: <ChecklistIcon size={48} accent={COLORS.teal} color={COLORS.navy} />,
      at: c3,
      x: 80,
      y: 894,
      rotate: 1.0,
    },
    {
      title: 'Obat sesuai resep',
      desc: 'Bila diresepkan dokter',
      bg: COLORS.lavenderLight,
      accent: COLORS.lavender,
      icon: <PillIcon size={48} accent={COLORS.lavenderDark} color={COLORS.navy} />,
      at: c4,
      x: 510,
      y: 894,
      rotate: -1.2,
    },
  ];

  return (
    <AbsoluteFill>
      {/* ---------- heading ---------- */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 338,
          width: 840,
          height: 88,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          zIndex: 6,
          opacity: frame >= c0 - 4 ? 1 : 0,
          transform: `scale(${0.65 + 0.35 * headIn})`,
        }}
      >
        <div style={{transform: `scale(${0.8 + 0.25 * Math.sin(frame / 7)}) rotate(${frame * 0.4}deg)`}}>
          <SparkleIcon size={40} color={COLORS.coral} accent={COLORS.navy} />
        </div>
        <span style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 72, letterSpacing: -2, color: COLORS.navy}}>
          ADHD
        </span>
        <span
          style={{
            fontFamily: FONT.display,
            fontWeight: 800,
            fontSize: 72,
            letterSpacing: -2,
            color: COLORS.navy,
            backgroundColor: COLORS.yellow,
            padding: '0 18px 6px',
            borderRadius: 20,
            border: `4px solid ${COLORS.navy}`,
            boxShadow: shadow(COLORS.navy, 5, 6),
          }}
        >
          bisa dikelola
        </span>
      </div>

      {/* ---------- support net + character ---------- */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none'}}>
        <Thread
          d="M 126 632 C 238 520 380 560 500 566 C 620 560 762 520 874 632"
          progress={netA}
          color={COLORS.teal}
          width={9}
          dot
        />
        <Thread
          d="M 196 652 C 318 590 420 620 500 624 C 580 620 682 590 804 652"
          progress={netB}
          color={COLORS.coral}
          width={9}
          dot
        />
        <Thread d="M 126 632 C 240 600 360 640 440 612" progress={prog(frame, 30, 74)} color={COLORS.yellowDark} width={6} />
        <Thread d="M 874 632 C 760 600 640 640 560 612" progress={prog(frame, 40, 84)} color={COLORS.lavender} width={6} />
      </svg>

      {/* net end nodes */}
      {[
        {x: 112, y: 620, c: COLORS.coral},
        {x: 860, y: 620, c: COLORS.yellow},
        {x: 182, y: 640, c: COLORS.teal},
        {x: 790, y: 640, c: COLORS.lavender},
      ].map((n, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: n.x,
            top: n.y,
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: n.c,
            border: `4px solid ${COLORS.navy}`,
            zIndex: 3,
            opacity: prog(frame, 30 + i * 8, 42 + i * 8),
            transform: `scale(${0.5 + 0.5 * springAt(frame, fps, 30 + i * 8, {damping: 10, stiffness: 170, mass: 0.5})})`,
          }}
        />
      ))}

      {/* character */}
      <div
        style={{
          position: 'absolute',
          left: 405,
          top: 446,
          zIndex: 4,
          opacity: charIn > 0.01 ? 1 : 0,
          transform: `translateY(${bob + (1 - charIn) * 24}px) scale(${(0.9 + 0.1 * charIn) * (1 + 0.035 * (glow - 0.6))})`,
          transformOrigin: '50% 80%',
        }}
      >
        <Character
          size={190}
          mood={frame >= c5 ? 'hopeful' : 'happy'}
          lookX={0}
          lookY={frame >= c0 && frame < c0 + 20 ? -3 : 0}
          blink={[30, 31, 32, 160, 161, 162, 300, 301, 302].includes(frame)}
        />
      </div>

      {/* floating sparkles / hearts around character */}
      {[
        {x: 322, y: 486, c: COLORS.yellow, s: 34, ph: 0},
        {x: 660, y: 470, c: COLORS.coral, s: 30, ph: 1.2},
        {x: 348, y: 588, c: COLORS.teal, s: 24, ph: 2.1},
        {x: 642, y: 584, c: COLORS.lavender, s: 26, ph: 3.0},
      ].map((sp, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: sp.x,
            top: sp.y + float(frame + i * 25, 7, 26),
            zIndex: 5,
            opacity: 0.9,
            transform: `scale(${0.75 + 0.3 * Math.sin(frame / 7 + sp.ph)}) rotate(${Math.sin(frame / 11 + sp.ph) * 12}deg)`,
          }}
        >
          <SparkleIcon size={sp.s} color={sp.c} accent={COLORS.navy} strokeWidth={4} />
        </div>
      ))}

      {/* hearts floating at "hidup lebih baik" */}
      {frame >= c6
        ? [0, 1, 2].map((i) => {
            const t = frame - c6 - i * 7;
            if (t < 0) return null;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 290 + i * 150 + Math.sin(t / 9 + i) * 18,
                  top: 520 - Math.min(t, 70) * 1.5,
                  zIndex: 5,
                  opacity: Math.max(0, 1 - t / 80),
                  transform: `rotate(${Math.sin(t / 8 + i) * 14}deg)`,
                }}
              >
                <HeartIcon size={34 - i * 3} accent={[COLORS.coral, COLORS.coral, COLORS.yellow][i]} color={COLORS.navy} />
              </div>
            );
          })
        : null}

      {/* ---------- 2x2 support cards ---------- */}
      {cards.map((card, i) => {
        const visible = frame >= card.at;
        const enter = springAt(frame, fps, card.at, {damping: 14, stiffness: 140, mass: 0.65});
        const waveT = frame - (c5 + i * 4);
        const wave = waveT >= 0 ? Math.sin(waveT / 5) * Math.exp(-waveT / 22) : 0;
        const hl = card.highlightDescAt ? prog(frame, card.highlightDescAt, card.highlightDescAt + 8) : 0;

        const descStyle: CSSProperties = {
          display: 'inline-block',
          backgroundColor: hl > 0 ? `rgba(246,189,96,${hl})` : 'transparent',
          padding: hl > 0 ? '2px 10px' : '2px 0',
          marginLeft: hl > 0 ? -10 : 0,
          borderRadius: 10,
        };

        return (
          <div
            key={card.title}
            style={{
              position: 'absolute',
              left: card.x,
              top: card.y,
              width: 410,
              height: 206,
              zIndex: 6,
              opacity: visible ? 1 : 0,
              transform: `translateY(${(1 - enter) * 54}px) scale(${(0.86 + 0.14 * enter) * (1 + 0.035 * wave)})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: card.bg,
                border: `4px solid ${COLORS.navy}`,
                borderRadius: 30,
                boxShadow: shadow(COLORS.navy, 6, 8),
                transform: `rotate(${card.rotate}deg)`,
                boxSizing: 'border-box',
                padding: '22px',
              }}
            >
              {/* icon tile */}
              <div
                style={{
                  position: 'absolute',
                  left: 22,
                  top: 22,
                  width: 84,
                  height: 84,
                  borderRadius: 24,
                  backgroundColor: card.accent,
                  border: `4px solid ${COLORS.navy}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${[-3, 3, -2, 2][i]}deg)`,
                }}
              >
                {card.icon}
              </div>

              {/* index */}
              <div
                style={{
                  position: 'absolute',
                  right: 20,
                  top: 18,
                  fontFamily: FONT.display,
                  fontWeight: 800,
                  fontSize: 22,
                  color: COLORS.navy,
                  opacity: 0.3,
                  letterSpacing: -0.5,
                }}
              >
                0{i + 1}
              </div>

              {/* title */}
              <div
                style={{
                  position: 'absolute',
                  left: 122,
                  top: 24,
                  width: 246,
                  fontFamily: FONT.display,
                  fontWeight: 800,
                  fontSize: 35,
                  lineHeight: 1.05,
                  letterSpacing: -1.2,
                  color: COLORS.navy,
                }}
              >
                {card.title}
              </div>

              {/* description */}
              <div
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 132,
                  width: 360,
                  fontFamily: FONT.body,
                  fontWeight: 700,
                  fontSize: 25,
                  letterSpacing: -0.3,
                  color: COLORS.navy,
                  opacity: 0.78,
                }}
              >
                <span style={descStyle}>{card.desc}</span>
              </div>
            </div>
          </div>
        );
      })}

      <Sfx at={c0 - 4} name="chime" volume={0.3} />
      <Sfx at={c1} name="pop" volume={0.4} />
      <Sfx at={c1 + 10} name="pop" volume={0.38} />
      <Sfx at={c2} name="pop-low" volume={0.3} />
      <Sfx at={c3} name="pop" volume={0.4} />
      <Sfx at={c4} name="pop" volume={0.4} />
      <Sfx at={c5} name="chime" volume={0.28} />
      <Sfx at={c6} name="chime" volume={0.22} />
    </AbsoluteFill>
  );
};
