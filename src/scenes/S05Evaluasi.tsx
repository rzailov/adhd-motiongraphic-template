import type {CSSProperties, FC, ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  CheckIcon,
  ClockIcon,
  PeopleIcon,
  PhoneIcon,
  SchoolIcon,
  StampIcon,
  WorkIcon,
} from '../components/Icons';
import {Sfx} from '../components/Sfx';
import {Thread} from '../components/Thread';
import {phraseAt, wordAt} from '../lib/cues';
import {CLAMP, prog, springAt} from '../lib/anim';
import {COLORS, FONT, shadow} from '../theme';

const AreaChip: FC<{
  icon: ReactNode;
  label: string;
  bg: string;
  scale: number;
  visible: boolean;
}> = ({icon, label, bg, scale, visible}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 54,
      padding: '0 18px 0 10px',
      backgroundColor: bg,
      border: `2.5px solid ${COLORS.navy}`,
      borderRadius: 999,
      fontFamily: FONT.body,
      fontWeight: 800,
      fontSize: 28,
      color: COLORS.navy,
      whiteSpace: 'nowrap',
      opacity: visible ? 1 : 0,
      transform: `scale(${0.5 + 0.5 * scale})`,
      transformOrigin: '0% 50%',
    }}
  >
    {icon}
    {label}
  </div>
);

export const S05Evaluasi: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = phraseAt('evaluasi', 0);
  const c1 = phraseAt('evaluasi', 1);
  const c2 = phraseAt('evaluasi', 2);
  const c5 = phraseAt('evaluasi', 5);
  const c6 = phraseAt('evaluasi', 6);
  const c7 = phraseAt('evaluasi', 7);

  const fSekolah = wordAt('evaluasi', 'sekolah') - 2;
  const fPekerjaan = wordAt('evaluasi', 'pekerjaan') - 2;
  const fHubungan = wordAt('evaluasi', 'hubungan') - 2;

  const cardIn = springAt(frame, fps, 0, {damping: 14, stiffness: 130, mass: 0.7});
  const headIn = springAt(frame, fps, c0 - 4, {damping: 12, stiffness: 160, mass: 0.6});

  const row1In = springAt(frame, fps, c1 - 2, {damping: 13, stiffness: 150, mass: 0.6});
  const row2In = springAt(frame, fps, c2 - 2, {damping: 13, stiffness: 150, mass: 0.6});
  const row3In = springAt(frame, fps, c2 + 4, {damping: 13, stiffness: 150, mass: 0.6});
  const timeline = prog(frame, c1 + 4, c1 + 24);

  const sSekolah = springAt(frame, fps, fSekolah, {damping: 12, stiffness: 170, mass: 0.55});
  const sPekerjaan = springAt(frame, fps, fPekerjaan, {damping: 12, stiffness: 170, mass: 0.55});
  const sHubungan = springAt(frame, fps, fHubungan, {damping: 12, stiffness: 170, mass: 0.55});

  // bottom area
  const rightIn = springAt(frame, fps, c5 - 4, {damping: 14, stiffness: 140, mass: 0.65});
  const role1 = springAt(frame, fps, c5 + 2, {damping: 11, stiffness: 170, mass: 0.55});
  const role2 = springAt(frame, fps, c6 + 2, {damping: 11, stiffness: 170, mass: 0.55});

  const quizIn = springAt(frame, fps, c6 - 4, {damping: 14, stiffness: 140, mass: 0.65});
  const quizVisible = frame >= c6 - 4;
  const xStrike = prog(frame, c7 + 2, c7 + 12);
  const arrow = prog(frame, c7 + 2, c7 + 14);
  const stampIn = springAt(frame, fps, c7, {damping: 11, stiffness: 190, mass: 0.7});
  const stampVisible = frame >= c7;
  const stampRing = prog(frame, c7, c7 + 18);

  const shake = Math.sin(frame / 5) * 2.5 * prog(frame, c6, c6 + 10) * (1 - prog(frame, c6 + 10, c6 + 22));

  const rowStyle = (s: number, visible: boolean): CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: `translateX(${(1 - s) * 30}px)`,
  });

  return (
    <AbsoluteFill>
      {/* ---------- clipboard card ---------- */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 350,
          width: 840,
          height: 472,
          zIndex: 5,
          opacity: cardIn > 0.01 ? 1 : 0,
          transform: `translateY(${(1 - cardIn) * 40}px) scale(${0.94 + 0.06 * cardIn})`,
        }}
      >
        {/* clip */}
        <div
          style={{
            position: 'absolute',
            left: 340,
            top: -24,
            width: 160,
            height: 48,
            backgroundColor: COLORS.yellow,
            border: `4px solid ${COLORS.navy}`,
            borderRadius: 16,
            boxShadow: shadow(COLORS.navy, 4, 4),
            zIndex: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{width: 44, height: 14, borderRadius: 99, backgroundColor: COLORS.navy}} />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: COLORS.creamLight,
            border: `4px solid ${COLORS.navy}`,
            borderRadius: 34,
            boxShadow: shadow(COLORS.navy, 8, 10),
            transform: 'rotate(-0.6deg)',
          }}
        >
          {/* header pill */}
          <div
            style={{
              position: 'absolute',
              left: 28,
              top: 22,
              height: 50,
              padding: '0 20px 0 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: COLORS.yellowLight,
              border: `3px solid ${COLORS.navy}`,
              borderRadius: 999,
              fontFamily: FONT.body,
              fontWeight: 800,
              fontSize: 27,
              color: COLORS.navy,
              opacity: frame >= c0 - 4 ? 1 : 0,
              transform: `scale(${0.7 + 0.3 * headIn})`,
              transformOrigin: '0% 50%',
            }}
          >
            <CheckIcon size={30} accent={COLORS.teal} />
            Tanda yang perlu dievaluasi
          </div>

          {/* row 1 */}
          <div style={{...rowStyle(row1In, frame >= c1 - 2), position: 'absolute', left: 28, top: 90, width: 780, height: 116}}>
            <div style={{position: 'absolute', left: 0, top: 4}}>
              <CheckIcon size={50} accent={COLORS.teal} />
            </div>
            <div style={{position: 'absolute', left: 68, top: 0, fontFamily: FONT.display, fontWeight: 800, fontSize: 41, letterSpacing: -1, color: COLORS.navy, whiteSpace: 'nowrap'}}>
              Muncul sebelum usia 12 tahun
            </div>
            {/* timeline */}
            <div style={{position: 'absolute', left: 68, top: 64, width: 640, height: 36}}>
              <div style={{position: 'absolute', left: 0, top: 10, width: '100%', height: 12, borderRadius: 99, backgroundColor: 'rgba(29,42,68,0.14)'}} />
              <div style={{position: 'absolute', left: 0, top: 10, width: `${timeline * 100}%`, height: 12, borderRadius: 99, backgroundColor: COLORS.coral}} />
              {[0, 0.5, 1].map((p) => (
                <div key={p} style={{position: 'absolute', left: `calc(${p * 100}% - 5px)`, top: 5, width: 10, height: 22, borderRadius: 4, backgroundColor: COLORS.navy}} />
              ))}
              <div
                style={{
                  position: 'absolute',
                  left: `calc(${timeline * 100}% - 15px)`,
                  top: 0,
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  backgroundColor: COLORS.yellow,
                  border: `4px solid ${COLORS.navy}`,
                  boxSizing: 'border-box',
                  opacity: timeline > 0.01 ? 1 : 0,
                }}
              />
              <div style={{position: 'absolute', left: 0, top: 30, fontFamily: FONT.body, fontWeight: 700, fontSize: 20, color: COLORS.navy, opacity: 0.6}}>0</div>
              <div style={{position: 'absolute', right: 0, top: 30, fontFamily: FONT.body, fontWeight: 700, fontSize: 20, color: COLORS.navy, opacity: 0.6}}>12 tahun</div>
            </div>
          </div>

          <div style={{position: 'absolute', left: 28, top: 212, width: 780, borderTop: '3px dashed rgba(29,42,68,0.14)'}} />

          {/* row 2 */}
          <div style={{...rowStyle(row2In, frame >= c2 - 2), position: 'absolute', left: 28, top: 228, width: 780, height: 80}}>
            <div style={{position: 'absolute', left: 0, top: 0}}>
              <CheckIcon size={50} accent={COLORS.coral} />
            </div>
            <div style={{position: 'absolute', left: 68, top: 2, fontFamily: FONT.display, fontWeight: 800, fontSize: 41, letterSpacing: -1, color: COLORS.navy, whiteSpace: 'nowrap'}}>
              Berlangsung lama
            </div>
            <div style={{position: 'absolute', right: 4, top: 0, transform: `rotate(${Math.sin(frame / 9) * 7}deg)`}}>
              <ClockIcon size={64} accent={COLORS.yellow} />
            </div>
          </div>

          <div style={{position: 'absolute', left: 28, top: 314, width: 780, borderTop: '3px dashed rgba(29,42,68,0.14)'}} />

          {/* row 3 */}
          <div style={{...rowStyle(row3In, frame >= c2 + 4), position: 'absolute', left: 28, top: 330, width: 780, height: 130}}>
            <div style={{position: 'absolute', left: 0, top: 0}}>
              <CheckIcon size={50} accent={COLORS.lavender} />
            </div>
            <div style={{position: 'absolute', left: 68, top: 2, fontFamily: FONT.display, fontWeight: 800, fontSize: 41, letterSpacing: -1, color: COLORS.navy, whiteSpace: 'nowrap'}}>
              Mengganggu banyak area
            </div>
            <div style={{position: 'absolute', left: 68, top: 62, display: 'flex', gap: 12}}>
              <AreaChip icon={<SchoolIcon size={34} accent={COLORS.tealLight} />} label="Sekolah" bg={COLORS.tealLight} scale={sSekolah} visible={frame >= fSekolah} />
              <AreaChip icon={<WorkIcon size={34} accent={COLORS.coralLight} />} label="Pekerjaan" bg={COLORS.coralLight} scale={sPekerjaan} visible={frame >= fPekerjaan} />
              <AreaChip icon={<PeopleIcon size={34} accent={COLORS.lavenderLight} />} label="Hubungan" bg={COLORS.lavenderLight} scale={sHubungan} visible={frame >= fHubungan} />
            </div>
          </div>
        </div>
      </div>

      {/* ---------- bottom left: kuis internet ---------- */}
      {quizVisible ? (
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 852,
            width: 252,
            height: 250,
            zIndex: 6,
            opacity: quizIn > 0.01 ? 1 : 0,
            transform: `translateY(${(1 - quizIn) * 40}px) rotate(${-3 - 2.5 * prog(frame, c7, c7 + 10)}deg) scale(${0.9 + 0.1 * quizIn})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#EFE9DB',
              border: `4px solid ${COLORS.navy}`,
              borderRadius: 28,
              boxShadow: shadow(COLORS.navy, 6, 7),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 18,
              boxSizing: 'border-box',
              opacity: 1 - 0.25 * prog(frame, c7, c7 + 10),
            }}
          >
            <div style={{position: 'relative'}}>
              <PhoneIcon size={76} accent={COLORS.creamLight} />
              <div style={{position: 'absolute', left: 0, top: 0, width: 76, height: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.display, fontWeight: 800, fontSize: 30, color: COLORS.coral, paddingTop: 2}}>
                ?
              </div>
            </div>
            <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 36, letterSpacing: -0.8, color: COLORS.navy, marginTop: 12}}>
              Kuis internet
            </div>
            <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 21, color: COLORS.navy, opacity: 0.6, marginTop: 2}}>
              tebak-tebakan online
            </div>
          </div>
          {/* strike X */}
          <svg width={252} height={250} viewBox="0 0 252 250" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <Thread d="M 30 28 L 224 222" progress={xStrike} color={COLORS.coralDark} width={16} />
            <Thread d="M 224 28 L 30 222" progress={xStrike} color={COLORS.coralDark} width={16} />
          </svg>
        </div>
      ) : null}

      {/* ---------- arrow ---------- */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, zIndex: 7, pointerEvents: 'none'}}>
        <Thread d="M 346 977 L 430 977" progress={arrow} color={COLORS.navy} width={8} />
        {arrow > 0.9 ? (
          <path d="M 424 960 L 444 977 L 424 994" fill="none" stroke={COLORS.navy} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity={prog(frame, c7 + 10, c7 + 14)} />
        ) : null}
      </svg>

      {/* ---------- bottom right: professional evaluation ---------- */}
      <div
        style={{
          position: 'absolute',
          left: 446,
          top: 850,
          width: 474,
          height: 254,
          zIndex: 8,
          opacity: frame >= c5 - 4 ? 1 : 0,
          transform: `translate(${shake}px, ${(1 - rightIn) * 40}px) scale(${0.9 + 0.1 * rightIn})`,
        }}
      >
        {/* pre-stamp card */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: COLORS.creamLight,
            border: `4px solid ${COLORS.navy}`,
            borderRadius: 30,
            boxShadow: shadow(COLORS.navy, 6, 7),
            transform: 'rotate(1.2deg)',
            opacity: stampVisible ? 1 - prog(frame, c7, c7 + 5) : 1,
          }}
        >
          <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 25, color: COLORS.navy, opacity: 0.65}}>
            Ditegakkan oleh
          </div>
          <div style={{position: 'absolute', left: 20, right: 20, top: 82, display: 'flex', justifyContent: 'center', gap: 14}}>
            <div
              style={{
                height: 68,
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: COLORS.tealLight,
                border: `3px solid ${COLORS.navy}`,
                borderRadius: 999,
                fontFamily: FONT.body,
                fontWeight: 800,
                fontSize: 34,
                color: COLORS.navy,
                opacity: frame >= c5 + 2 ? 1 : 0,
                transform: `scale(${0.5 + 0.5 * role1})`,
              }}
            >
              <span style={{width: 22, height: 22, borderRadius: '50%', backgroundColor: COLORS.teal, border: `3px solid ${COLORS.navy}`}} />
              Psikolog
            </div>
            <div
              style={{
                height: 68,
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: COLORS.coralLight,
                border: `3px solid ${COLORS.navy}`,
                borderRadius: 999,
                fontFamily: FONT.body,
                fontWeight: 800,
                fontSize: 34,
                color: COLORS.navy,
                opacity: frame >= c6 + 2 ? 1 : 0,
                transform: `scale(${0.5 + 0.5 * role2})`,
              }}
            >
              <span style={{width: 22, height: 22, borderRadius: '50%', backgroundColor: COLORS.coral, border: `3px solid ${COLORS.navy}`}} />
              Psikiater
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 184, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 24, color: COLORS.navy, opacity: 0.55 * prog(frame, c6 + 8, c6 + 20)}}>
            lewat evaluasi menyeluruh
          </div>
        </div>

        {/* stamp card */}
        {stampVisible ? (
          <>
            {/* expanding ring */}
            <div
              style={{
                position: 'absolute',
                left: 237 - (120 + 90 * stampRing),
                top: 127 - (120 + 90 * stampRing),
                width: (120 + 90 * stampRing) * 2,
                height: (120 + 90 * stampRing) * 2,
                borderRadius: '50%',
                border: `5px solid ${COLORS.teal}`,
                opacity: (1 - stampRing) * 0.6,
                zIndex: 2,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 3,
                backgroundColor: COLORS.teal,
                border: `4px solid ${COLORS.navy}`,
                borderRadius: 30,
                boxShadow: shadow(COLORS.navy, 8, 10),
                transform: `rotate(${-1.5 + Math.sin(frame / 20) * 0.6}deg) scale(${0.6 + 0.4 * stampIn})`,
                opacity: stampIn > 0.01 ? 1 : 0,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '0 22px',
                boxSizing: 'border-box',
              }}
            >
              <StampIcon size={96} accent={COLORS.yellow} color={COLORS.navy} />
              <div>
                <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 48, lineHeight: 1.0, letterSpacing: -1.2, color: COLORS.creamLight}}>
                  Evaluasi
                  <br />
                  profesional
                </div>
                <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 24, color: COLORS.creamLight, opacity: 0.92, marginTop: 8}}>
                  oleh psikolog / psikiater
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <Sfx at={0} name="pop" volume={0.3} />
      <Sfx at={c1 - 2} name="pop" volume={0.34} />
      <Sfx at={c2 - 2} name="pop-low" volume={0.34} />
      <Sfx at={fSekolah} name="pop-low" volume={0.3} />
      <Sfx at={fPekerjaan} name="pop-low" volume={0.3} />
      <Sfx at={fHubungan} name="pop-low" volume={0.3} />
      <Sfx at={c5 - 2} name="pop" volume={0.32} />
      <Sfx at={c6 + 2} name="pop-low" volume={0.32} />
      <Sfx at={c7 - 2} name="whoosh" volume={0.22} />
      <Sfx at={c7} name="stamp" volume={0.55} />
      <Sfx at={c7 + 8} name="chime" volume={0.28} />
    </AbsoluteFill>
  );
};
