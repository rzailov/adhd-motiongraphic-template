import type {CSSProperties, ReactNode} from 'react';
import {COLORS} from '../theme';

export type Mood = 'distracted' | 'focused' | 'happy' | 'hopeful';

type CharacterProps = {
  size?: number;
  mood?: Mood;
  lookX?: number;
  lookY?: number;
  blink?: boolean;
  bodyColor?: string;
  style?: CSSProperties;
};

/** Flat, friendly main character. viewBox 400 x 420 (head + shoulders). */
export const Character: React.FC<CharacterProps> = ({
  size = 380,
  mood = 'happy',
  lookX = 0,
  lookY = 0,
  blink = false,
  bodyColor = COLORS.coral,
  style,
}) => {
  const stroke = COLORS.navy;
  const height = (size * 420) / 400;

  const brows: Record<Mood, ReactNode> = {
    distracted: (
      <>
        <path d="M144 168C156 158 172 158 184 167" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        <path d="M218 173C230 168 244 171 254 180" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
    focused: (
      <>
        <path d="M146 172C158 168 172 170 184 177" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        <path d="M254 172C242 168 228 170 216 177" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
    happy: (
      <>
        <path d="M146 170C158 162 172 162 184 169" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        <path d="M216 169C228 162 242 162 254 170" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
    hopeful: (
      <>
        <path d="M146 164C158 156 172 156 184 164" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        <path d="M216 164C228 156 242 156 254 164" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
  };

  const mouth: Record<Mood, ReactNode> = {
    distracted: (
      <path d="M180 254C188 247 195 261 203 254C210 248 217 252 222 256" stroke={stroke} strokeWidth="7" strokeLinecap="round" fill="none" />
    ),
    focused: (
      <path d="M186 252C194 262 208 262 216 252" stroke={stroke} strokeWidth="8" strokeLinecap="round" fill="none" />
    ),
    happy: (
      <path d="M178 248C190 270 212 270 224 248Z" fill={COLORS.coral} stroke={stroke} strokeWidth="7" strokeLinejoin="round" />
    ),
    hopeful: (
      <path d="M178 248C190 270 212 270 224 248Z" fill={COLORS.coral} stroke={stroke} strokeWidth="7" strokeLinejoin="round" />
    ),
  };

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 400 420"
      style={{display: 'block', overflow: 'visible', ...style}}
    >
      {/* hoodie / shoulders */}
      <path
        d="M58 420C58 350 110 314 200 314C290 314 342 350 342 420Z"
        fill={bodyColor}
        stroke={stroke}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      {/* hoodie neckline */}
      <path d="M158 320C176 346 224 346 242 320" fill={COLORS.coralDark} stroke={stroke} strokeWidth="7" strokeLinejoin="round" />
      <path d="M186 340L182 378" stroke={COLORS.creamLight} strokeWidth="7" strokeLinecap="round" />
      <path d="M214 340L218 378" stroke={COLORS.creamLight} strokeWidth="7" strokeLinecap="round" />
      <circle cx="182" cy="382" r="6" fill={COLORS.yellow} stroke={stroke} strokeWidth="4" />
      <circle cx="218" cy="382" r="6" fill={COLORS.yellow} stroke={stroke} strokeWidth="4" />

      {/* neck */}
      <rect x="172" y="282" width="56" height="50" rx="22" fill={COLORS.skin} stroke={stroke} strokeWidth="8" />

      {/* ears */}
      <circle cx="104" cy="200" r="23" fill={COLORS.skin} stroke={stroke} strokeWidth="8" />
      <circle cx="296" cy="200" r="23" fill={COLORS.skin} stroke={stroke} strokeWidth="8" />
      <path d="M100 194C104 198 106 204 105 210" stroke={COLORS.skinDark} strokeWidth="5" strokeLinecap="round" />
      <path d="M300 194C296 198 294 204 295 210" stroke={COLORS.skinDark} strokeWidth="5" strokeLinecap="round" />

      {/* head */}
      <ellipse cx="200" cy="196" rx="95" ry="103" fill={COLORS.skin} stroke={stroke} strokeWidth="8" />

      {/* hair */}
      <path
        d="M104 194C94 120 138 74 200 76C264 74 308 122 296 196C286 172 270 154 250 146C226 164 178 168 148 144C130 156 114 172 104 194Z"
        fill={stroke}
        stroke={stroke}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path d="M190 80C202 60 226 56 244 68" stroke={stroke} strokeWidth="9" strokeLinecap="round" />

      {/* cheeks */}
      <ellipse cx="140" cy="234" rx="17" ry="10" fill={COLORS.coral} opacity="0.34" />
      <ellipse cx="260" cy="234" rx="17" ry="10" fill={COLORS.coral} opacity="0.34" />

      {brows[mood]}

      {/* eyes */}
      {blink ? (
        <>
          <path d="M154 202C162 208 172 208 180 202" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
          <path d="M220 202C228 208 238 208 246 202" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        </>
      ) : (
        <g transform={`translate(${lookX} ${lookY})`}>
          <ellipse cx="167" cy="202" rx="11" ry="14" fill={stroke} />
          <ellipse cx="233" cy="202" rx="11" ry="14" fill={stroke} />
          <circle cx="171" cy="197" r="4.2" fill={COLORS.creamLight} />
          <circle cx="237" cy="197" r="4.2" fill={COLORS.creamLight} />
        </g>
      )}

      {mouth[mood]}

      {/* small sweat drop when distracted */}
      {mood === 'distracted' ? (
        <path
          d="M310 128C318 142 324 150 324 158C324 168 316 175 307 175C298 175 290 168 290 158C290 150 300 140 310 128Z"
          fill={COLORS.tealLight}
          stroke={stroke}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
};
