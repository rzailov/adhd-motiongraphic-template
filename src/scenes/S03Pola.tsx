import type {CSSProperties, FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BoltIcon, FocusIcon} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {phraseAt} from '../lib/cues';
import {prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

type ChipDef = {label: string; at: number; bg: string};

type CardDef = {
  title: string;
  cue: number;
  top: number;
  accent: string;
  icon: ReactNode;
  chips: ChipDef[];
};

const CombinedIcon: FC = () => (
  <svg width="68" height="68" viewBox="0 0 64 64" fill="none">
    <circle cx="24" cy="32" r="17" fill={COLORS.coralLight} stroke={COLORS.navy} strokeWidth="5" />
    <circle cx="40" cy="32" r="17" fill={COLORS.tealLight} stroke={COLORS.navy} strokeWidth="5" />
    <path d="M32 21.5C28.5 25 26.5 28.4 26.5 32C26.5 35.6 28.5 39 32 42.5C35.5 39 37.5 35.6 37.5 32C37.5 28.4 35.5 25 32 21.5Z" fill={COLORS.lavender} stroke={COLORS.navy} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

export const S03Pola: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = phraseAt('pola', 0);
  const c1 = phraseAt('pola', 1);
  const c2 = phraseAt('pola', 2);
  const c3 = phraseAt('pola', 3);
  const c4 = phraseAt('pola', 4);
  const c5 = phraseAt('pola', 5);
  const c6 = phraseAt('pola', 6);
  const c7 = phraseAt('pola', 7);
  const c8 = phraseAt('pola', 8);

  const cards: CardDef[] = [
    {
      title: 'Inatentif',
      cue: c1,
      top: 438,
      accent: COLORS.teal,
      icon: <FocusIcon size={68} color={COLORS.navy} accent={COLORS.creamLight} />,
      chips: [
        {label: 'Sulit fokus', at: c1 + 8, bg: COLORS.tealLight},
        {label: 'Mudah lupa detail', at: c2, bg: COLORS.tealLight},
        {label: 'Sering kehilangan barang', at: c3 - 2, bg: COLORS.tealLight},
      ],
    },
    {
      title: 'Hiperaktif-Impulsif',
      cue: c4,
      top: 670,
      accent: COLORS.coral,
      icon: <BoltIcon size={68} color={COLORS.navy} accent={COLORS.yellow} />,
      chips: [
        {label: 'Gelisah', at: c4 + 8, bg: COLORS.coralLight},
        {label: 'Banyak bicara', at: c5, bg: COLORS.coralLight},
        {label: 'Bertindak sebelum berpikir', at: c6 - 2, bg: COLORS.coralLight},
      ],
    },
    {
      title: 'Gabungan',
      cue: c7,
      top: 902,
      accent: COLORS.lavender,
      icon: <CombinedIcon />,
      chips: [
        {label: 'Ciri inatentif', at: c7 + 8, bg: COLORS.tealLight},
        {label: 'Ciri hiperaktif-impulsif', at: c7 + 18, bg: COLORS.coralLight},
      ],
    },
  ];

  const active = frame >= c7 ? 2 : frame >= c4 ? 1 : 0;
  const undim = springAt(frame, fps, c8, {damping: 14, stiffness: 130, mass: 0.7});
  const headAOut = prog(frame, c8, c8 + 8);
  const headBIn = springAt(frame, fps, c8, {damping: 12, stiffness: 150, mass: 0.6});
  const headIn = springAt(frame, fps, c0 - 4, {damping: 12, stiffness: 150, mass: 0.6});

  return (
    <AbsoluteFill>
      {/* heading */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 340,
          width: 840,
          height: 72,
          zIndex: 6,
        }}
      >
        {/* heading A */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            opacity: (frame >= c0 - 4 ? 1 : 0) * (1 - headAOut),
            transform: `translateY(${-14 * headAOut}px) scale(${0.65 + 0.35 * headIn})`,
          }}
        >
          {[COLORS.teal, COLORS.coral, COLORS.lavender].map((c, i) => (
            <span key={i} style={{width: 22, height: 22, borderRadius: '50%', backgroundColor: c, border: `3px solid ${COLORS.navy}`}} />
          ))}
          <span
            style={{
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: 60,
              letterSpacing: -1.5,
              color: COLORS.navy,
              marginLeft: 6,
            }}
          >
            Tiga pola utama
          </span>
        </div>

        {/* heading B */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            opacity: frame >= c8 ? 1 : 0,
            transform: `scale(${0.7 + 0.3 * headBIn})`,
          }}
        >
          <span
            style={{
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: 60,
              letterSpacing: -1.5,
              color: COLORS.navy,
            }}
          >
            Tiap orang
          </span>
          <span
            style={{
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: 60,
              letterSpacing: -1.5,
              color: COLORS.navy,
              backgroundColor: COLORS.yellow,
              padding: '2px 18px 6px',
              borderRadius: 18,
              border: `3px solid ${COLORS.navy}`,
              boxShadow: shadow(COLORS.navy, 4, 5),
            }}
          >
            berbeda
          </span>
        </div>
      </div>

      {/* cards */}
      {cards.map((card, i) => {
        const visible = frame >= card.cue;
        const enter = springAt(frame, fps, card.cue, {damping: 14, stiffness: 130, mass: 0.7});
        const dim = i < active ? 1 - undim : 1;
        const opacity = visible ? 0.48 + 0.52 * dim : 0;
        const scale = (0.9 + 0.1 * enter) * (0.965 + 0.035 * dim);
        const translateX = (1 - enter) * 70;
        const translateY = (1 - enter) * 36;

        return (
          <div
            key={card.title}
            style={{
              position: 'absolute',
              left: 80,
              top: card.top,
              width: 840,
              height: 214,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '0 26px 0 24px',
              backgroundColor: COLORS.creamLight,
              border: `4px solid ${COLORS.navy}`,
              borderRadius: 32,
              boxShadow: shadow(COLORS.navy, 7, 8),
              opacity,
              transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
              zIndex: 5 + i,
            }}
          >
            {/* icon tile */}
            <div
              style={{
                width: 112,
                height: 112,
                flexShrink: 0,
                borderRadius: 28,
                backgroundColor: card.accent,
                border: `4px solid ${COLORS.navy}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `rotate(${[-3, 2.5, -2][i]}deg)`,
              }}
            >
              {card.icon}
            </div>

            <div style={{flex: 1, minWidth: 0}}>
              <div
                style={{
                  fontFamily: FONT.display,
                  fontWeight: 800,
                  fontSize: 46,
                  lineHeight: 1.05,
                  letterSpacing: -1.2,
                  color: COLORS.navy,
                }}
              >
                {card.title}
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16}}>
                {card.chips.map((chip) => {
                  const s = springAt(frame, fps, chip.at, {damping: 12, stiffness: 170, mass: 0.55});
                  const chipVisible = frame >= chip.at;
                  return (
                    <div
                      key={chip.label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        height: 48,
                        padding: '0 16px',
                        borderRadius: 999,
                        backgroundColor: chip.bg,
                        border: `2.5px solid ${COLORS.navy}`,
                        fontFamily: FONT.body,
                        fontWeight: 700,
                        fontSize: 27,
                        letterSpacing: -0.3,
                        color: COLORS.navy,
                        whiteSpace: 'nowrap',
                        opacity: chipVisible ? 1 : 0,
                        transform: `scale(${0.5 + 0.5 * s})`,
                        transformOrigin: '0% 50%',
                      } as CSSProperties}
                    >
                      {chip.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}

      <Sfx at={c0 - 2} name="pop" volume={0.35} />
      <Sfx at={c1 - 6} name="whoosh" volume={0.18} />
      <Sfx at={c1} name="pop" volume={0.4} />
      <Sfx at={c2} name="pop-low" volume={0.3} />
      <Sfx at={c3 - 2} name="pop-low" volume={0.3} />
      <Sfx at={c4 - 6} name="whoosh" volume={0.18} />
      <Sfx at={c4} name="pop" volume={0.4} />
      <Sfx at={c5} name="pop-low" volume={0.3} />
      <Sfx at={c6 - 2} name="pop-low" volume={0.3} />
      <Sfx at={c7 - 6} name="whoosh" volume={0.18} />
      <Sfx at={c7} name="pop" volume={0.4} />
      <Sfx at={c8} name="chime" volume={0.28} />
    </AbsoluteFill>
  );
};
