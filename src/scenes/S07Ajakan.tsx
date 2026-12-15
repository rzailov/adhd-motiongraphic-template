import type {CSSProperties, FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Character} from '../components/Character';
import {
  BookmarkIcon,
  HeadphonesIcon,
  HeartIcon,
  ShareIcon,
  SparkleIcon,
} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {StickyNote} from '../components/StickyNote';
import {Thread} from '../components/Thread';
import {phraseAt, wordAt} from '../lib/cues';
import {float, prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

type ActionDef = {
  label: string;
  bg: string;
  icon: ReactNode;
  rotate: number;
};

const ACTIONS: ActionDef[] = [
  {
    label: 'Dengarkan',
    bg: COLORS.tealLight,
    icon: <HeadphonesIcon size={36} accent={COLORS.teal} />,
    rotate: -2,
  },
  {
    label: 'Pahami',
    bg: COLORS.coralLight,
    icon: <HeartIcon size={34} accent={COLORS.coral} />,
    rotate: 1.5,
  },
  {
    label: 'Beri kesempatan',
    bg: COLORS.yellowLight,
    icon: <SparkleIcon size={32} color={COLORS.yellow} accent={COLORS.navy} strokeWidth={4} />,
    rotate: -1.5,
  },
];

const ActionPill: FC<{
  action: ActionDef;
  scale: number;
  visible: boolean;
}> = ({action, scale, visible}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 72,
      padding: '0 20px 0 14px',
      backgroundColor: action.bg,
      border: `3px solid ${COLORS.navy}`,
      borderRadius: 999,
      boxShadow: shadow(COLORS.navy, 4, 5),
      fontFamily: FONT.body,
      fontWeight: 800,
      fontSize: 30,
      letterSpacing: -0.4,
      color: COLORS.navy,
      whiteSpace: 'nowrap',
      opacity: visible ? 1 : 0,
      transform: `rotate(${action.rotate}deg) scale(${0.45 + 0.55 * scale})`,
      transformOrigin: '50% 50%',
    }}
  >
    {action.icon}
    {action.label}
  </div>
);

export const S07Ajakan: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = phraseAt('ajakan', 0);
  const c1 = phraseAt('ajakan', 1);
  const c3 = phraseAt('ajakan', 3);
  const c4 = phraseAt('ajakan', 4);
  const c5 = phraseAt('ajakan', 5);

  const fDengarkan = wordAt('ajakan', 'dengarkan') - 2;
  const fPahami = wordAt('ajakan', 'pahami') - 2;
  const fKesempatan = wordAt('ajakan', 'kesempatan') - 4;

  // Part A
  const oldOut = prog(frame, c1, c1 + 12);
  const newIn = springAt(frame, fps, c1 + 2, {damping: 11, stiffness: 150, mass: 0.6});
  const newVisible = frame >= c1 + 2;
  const newWobble = Math.sin(frame / 14) * 1.5;
  const charIn = springAt(frame, fps, 0, {damping: 13, stiffness: 130, mass: 0.7});
  const p1 = springAt(frame, fps, fDengarkan, {damping: 12, stiffness: 170, mass: 0.55});
  const p2 = springAt(frame, fps, fPahami, {damping: 12, stiffness: 170, mass: 0.55});
  const p3 = springAt(frame, fps, fKesempatan, {damping: 12, stiffness: 170, mass: 0.55});
  const partAOut = prog(frame, c3 - 2, c3 + 10);
  const bob = float(frame, 4, 28);

  // End card
  const endStart = c3 + 2;
  const endIn = prog(frame, endStart, endStart + 10);
  const pillIn = springAt(frame, fps, endStart + 4, {damping: 12, stiffness: 160, mass: 0.6});
  const title1In = springAt(frame, fps, endStart + 8, {damping: 12, stiffness: 150, mass: 0.65});
  const title2In = springAt(frame, fps, endStart + 14, {damping: 10, stiffness: 160, mass: 0.65});
  const underline = prog(frame, endStart + 26, endStart + 48);
  const e1 = springAt(frame, fps, endStart + 22, {damping: 12, stiffness: 170, mass: 0.55});
  const e2 = springAt(frame, fps, endStart + 30, {damping: 12, stiffness: 170, mass: 0.55});
  const e3 = springAt(frame, fps, endStart + 38, {damping: 12, stiffness: 170, mass: 0.55});
  const ctaIn = springAt(frame, fps, endStart + 46, {damping: 11, stiffness: 160, mass: 0.6});
  const ctaVisible = frame >= endStart + 46;
  const ctaPulse = ctaVisible ? 1 + 0.028 * Math.sin((frame - endStart - 46) / 8) : 1;
  const footIn = prog(frame, endStart + 58, endStart + 72);

  const twinkle = 0.75 + 0.25 * Math.sin(frame / 7);
  const titleFloat = float(frame, 4, 36);

  const endPillStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    height: 72,
    padding: '0 20px 0 14px',
    border: `3px solid ${COLORS.navy}`,
    borderRadius: 999,
    boxShadow: shadow(COLORS.navy, 4, 5),
    fontFamily: FONT.body,
    fontWeight: 800,
    fontSize: 30,
    letterSpacing: -0.4,
    color: COLORS.navy,
    whiteSpace: 'nowrap',
  };

  return (
    <AbsoluteFill>
      {/* ================= PART A ================= */}
      {partAOut < 1 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            opacity: 1 - partAOut,
            transform: `scale(${1 - 0.07 * partAOut}) translateY(${-24 * partAOut}px)`,
            transformOrigin: '50% 55%',
          }}
        >
          {/* old note MALAS? crossed */}
          {oldOut < 1 ? (
            <div
              style={{
                position: 'absolute',
                left: 290,
                top: 356,
                opacity: 1 - oldOut,
                transform: `translateY(${-100 * oldOut}px) rotate(${-4 - 12 * oldOut}deg) scale(${1 - 0.2 * oldOut})`,
                transformOrigin: '50% 50%',
                zIndex: 6,
              }}
            >
              <StickyNote width={420} height={176} color={COLORS.yellow} rotate={0} style={{position: 'relative', overflow: 'hidden'}}>
                <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 104, letterSpacing: -2.5, color: COLORS.navy, lineHeight: 1, paddingBottom: 8}}>
                  MALAS?
                </div>
                <svg width={420} height={176} viewBox="0 0 420 176" style={{position: 'absolute', inset: 0}}>
                  <Thread d="M 34 146 L 388 34" progress={prog(frame, c0 - 2, c0 + 10)} color={COLORS.coralDark} width={14} />
                </svg>
              </StickyNote>
            </div>
          ) : null}

          {/* new note EMPATI */}
          {newVisible ? (
            <div
              style={{
                position: 'absolute',
                left: 290,
                top: 350,
                zIndex: 7,
                opacity: newIn > 0.01 ? 1 : 0,
                transform: `rotate(${2.5 + newWobble}deg) scale(${0.45 + 0.55 * newIn})`,
                transformOrigin: '50% 50%',
              }}
            >
              <StickyNote width={420} height={184} color={COLORS.teal} rotate={0} style={{position: 'relative'}}>
                <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 112, letterSpacing: -2, color: COLORS.creamLight, lineHeight: 1, paddingBottom: 10}}>
                  EMPATI
                </div>
              </StickyNote>
            </div>
          ) : null}

          {/* action pills */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 590,
              width: 840,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 14,
              zIndex: 8,
            }}
          >
            <ActionPill action={ACTIONS[0]} scale={p1} visible={frame >= fDengarkan} />
            <ActionPill action={ACTIONS[1]} scale={p2} visible={frame >= fPahami} />
            <ActionPill action={ACTIONS[2]} scale={p3} visible={frame >= fKesempatan} />
          </div>

          {/* character */}
          <div
            style={{
              position: 'absolute',
              left: 300,
              top: 690,
              zIndex: 4,
              opacity: charIn > 0.01 ? 1 : 0,
              transform: `translateY(${bob + (1 - charIn) * 30}px) scale(${0.9 + 0.1 * charIn})`,
              transformOrigin: '50% 90%',
            }}
          >
            <Character
              size={380}
              mood={frame >= fDengarkan ? 'hopeful' : 'happy'}
              lookX={0}
              lookY={frame >= fPahami ? -4 : -2}
              blink={[36, 37, 38, 150, 151, 152].includes(frame)}
            />
          </div>
        </div>
      ) : null}

      {/* ================= END CARD ================= */}
      {frame >= endStart ? (
        <div style={{position: 'absolute', inset: 0, zIndex: 8, opacity: endIn}}>
          {/* decorative sparkles */}
          {[
            {x: 122, y: 430, c: COLORS.coral, s: 46, ph: 0},
            {x: 862, y: 470, c: COLORS.teal, s: 38, ph: 1.3},
            {x: 842, y: 640, c: COLORS.coral, s: 30, ph: 2.2},
            {x: 146, y: 652, c: COLORS.lavender, s: 34, ph: 3.1},
          ].map((sp, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: sp.x,
                top: sp.y + float(frame + i * 20, 7, 28),
                transform: `scale(${twinkle + (i % 2) * 0.15}) rotate(${Math.sin(frame / 12 + sp.ph) * 14}deg)`,
              }}
            >
              <SparkleIcon size={sp.s} color={sp.c} accent={COLORS.navy} />
            </div>
          ))}

          {/* pill MENGENAL ADHD */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 350,
              width: 840,
              display: 'flex',
              justifyContent: 'center',
              opacity: frame >= endStart + 4 ? 1 : 0,
              transform: `scale(${0.6 + 0.4 * pillIn})`,
            }}
          >
            <div
              style={{
                height: 56,
                padding: '0 24px 0 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                backgroundColor: COLORS.creamLight,
                border: `3px solid ${COLORS.navy}`,
                borderRadius: 999,
                boxShadow: shadow(COLORS.navy, 4, 5),
                fontFamily: FONT.body,
                fontWeight: 800,
                fontSize: 27,
                letterSpacing: 2,
                color: COLORS.navy,
              }}
            >
              <SparkleIcon size={26} color={COLORS.coral} accent={COLORS.navy} strokeWidth={3.5} />
              MENGENAL ADHD
            </div>
          </div>

          {/* title */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 424,
              width: 840,
              textAlign: 'center',
              transform: `translateY(${titleFloat}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT.display,
                fontWeight: 800,
                fontSize: 98,
                lineHeight: 1.0,
                letterSpacing: -3,
                color: COLORS.navy,
                opacity: frame >= endStart + 8 ? 1 : 0,
                transform: `scale(${0.65 + 0.35 * title1In})`,
              }}
            >
              Bukan Sekadar
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 530,
              width: 840,
              height: 190,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translateY(${titleFloat}px)`,
            }}
          >
            {/* highlighter block */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 34,
                width: 540,
                height: 126,
                marginLeft: -270,
                backgroundColor: COLORS.yellow,
                border: `4px solid ${COLORS.navy}`,
                borderRadius: 26,
                boxShadow: shadow(COLORS.navy, 7, 8),
                transform: `rotate(-2deg) scale(${0.5 + 0.5 * title2In})`,
                opacity: frame >= endStart + 14 ? 1 : 0,
              }}
            />
            <div
              style={{
                position: 'relative',
                fontFamily: FONT.display,
                fontWeight: 800,
                fontSize: 168,
                lineHeight: 1,
                letterSpacing: -5,
                color: COLORS.navy,
                paddingBottom: 14,
                opacity: frame >= endStart + 14 ? 1 : 0,
                transform: `scale(${0.5 + 0.5 * title2In}) rotate(1deg)`,
              }}
            >
              Malas.
            </div>
          </div>

          {/* coral thread underline */}
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2}}>
            <Thread
              d="M 214 724 C 330 702 424 742 512 720 C 600 698 700 742 798 716"
              progress={underline}
              color={COLORS.coral}
              width={10}
              dot
            />
          </svg>

          {/* action pills row */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 770,
              width: 840,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 14,
              zIndex: 4,
            }}
          >
            {[
              {action: ACTIONS[0], s: e1, at: endStart + 22},
              {action: ACTIONS[1], s: e2, at: endStart + 30},
              {action: ACTIONS[2], s: e3, at: endStart + 38},
            ].map(({action, s, at}) => (
              <div
                key={action.label}
                style={{
                  ...endPillStyle,
                  backgroundColor: action.bg,
                  opacity: frame >= at ? 1 : 0,
                  transform: `rotate(${action.rotate}deg) scale(${0.45 + 0.55 * s})`,
                }}
              >
                {action.icon}
                {action.label}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 896,
              width: 840,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 4,
              opacity: ctaVisible ? 1 : 0,
            }}
          >
            <div
              style={{
                height: 96,
                padding: '0 34px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: COLORS.navy,
                border: `4px solid ${COLORS.navy}`,
                borderRadius: 999,
                boxShadow: shadow(COLORS.coral, 7, 8),
                transform: `scale(${(0.6 + 0.4 * ctaIn) * ctaPulse})`,
              }}
            >
              <BookmarkIcon size={40} accent={COLORS.yellow} color={COLORS.creamLight} />
              <span style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 42, letterSpacing: -1, color: COLORS.creamLight, whiteSpace: 'nowrap'}}>
                Simpan &amp; bagikan
              </span>
              <ShareIcon size={40} accent={COLORS.coral} color={COLORS.creamLight} />
            </div>
          </div>

          {/* footnote */}
          <div
            style={{
              position: 'absolute',
              left: 80,
              top: 1030,
              width: 840,
              textAlign: 'center',
              fontFamily: FONT.body,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: -0.2,
              color: COLORS.navy,
              opacity: 0.78 * footIn,
              transform: `translateY(${(1 - footIn) * 8}px)`,
            }}
          >
            Konsultasi ke psikolog atau psikiater bila perlu.
          </div>
        </div>
      ) : null}

      {/* Part A sfx */}
      <Sfx at={c0} name="paper" volume={0.45} />
      <Sfx at={c1 - 2} name="whoosh" volume={0.22} />
      <Sfx at={c1 + 2} name="pop" volume={0.42} />
      <Sfx at={fDengarkan} name="pop" volume={0.34} />
      <Sfx at={fPahami} name="pop-low" volume={0.34} />
      <Sfx at={fKesempatan} name="pop" volume={0.34} />
      <Sfx at={c3 - 2} name="whoosh" volume={0.22} />
      {/* End card sfx */}
      <Sfx at={endStart + 4} name="pop" volume={0.34} />
      <Sfx at={endStart + 14} name="pop" volume={0.4} />
      <Sfx at={endStart + 22} name="pop-low" volume={0.3} />
      <Sfx at={endStart + 30} name="pop-low" volume={0.3} />
      <Sfx at={endStart + 38} name="pop-low" volume={0.3} />
      <Sfx at={endStart + 46} name="chime" volume={0.34} />
    </AbsoluteFill>
  );
};
