import type {CSSProperties, ReactNode} from 'react';
import {COLORS} from '../theme';

type IconProps = {
  size?: number;
  color?: string;
  accent?: string;
  strokeWidth?: number;
  style?: CSSProperties;
};

const Svg: React.FC<{size: number; children: ReactNode; style?: CSSProperties}> = ({
  size,
  children,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    style={{display: 'block', flexShrink: 0, ...style}}
  >
    {children}
  </svg>
);

export const FocusIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.teal,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <circle cx="32" cy="32" r="19" stroke={color} strokeWidth={strokeWidth} />
    <circle cx="32" cy="32" r="8" fill={accent} stroke={color} strokeWidth={strokeWidth - 1} />
    <path d="M32 5V12M32 52V59M5 32H12M52 32H59" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="51" cy="13" r="4" fill={COLORS.coral} stroke={color} strokeWidth="3" />
  </Svg>
);

export const BoltIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.yellow,
  strokeWidth = 4.5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path
      d="M36 5L15 36H29L26 59L49 26H35L36 5Z"
      fill={accent}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  </Svg>
);

export const ImpulseIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.coral,
  strokeWidth = 7,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M10 14L27 32L10 50" stroke={accent} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 14L47 32L30 50" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="54" cy="32" r="4.5" fill={color} />
  </Svg>
);

export const HeartIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.coral,
  strokeWidth = 4.5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path
      d="M32 55C10 39 5 25 13 16C20 8 29 12 32 20C35 12 44 8 51 16C59 25 54 39 32 55Z"
      fill={accent}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path d="M20 24C21 20 24 18 28 19" stroke={COLORS.creamLight} strokeWidth="4" strokeLinecap="round" />
  </Svg>
);

export const SlidersIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.coral,
  strokeWidth = 5.5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M8 17H56M8 32H56M8 47H56" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="23" cy="17" r="8" fill={accent} stroke={color} strokeWidth={strokeWidth - 1} />
    <circle cx="43" cy="32" r="8" fill={COLORS.creamLight} stroke={color} strokeWidth={strokeWidth - 1} />
    <circle cx="29" cy="47" r="8" fill={accent} stroke={color} strokeWidth={strokeWidth - 1} />
  </Svg>
);

export const ChecklistIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.teal,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <rect x="9" y="10" width="46" height="46" rx="10" fill={COLORS.creamLight} stroke={color} strokeWidth={strokeWidth} />
    <path d="M18 24L22 28L29 20" stroke={accent} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 39L22 43L29 35" stroke={accent} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M35 24H46M35 39H46" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </Svg>
);

export const PillIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.lavender,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <g transform="rotate(-38 32 32)">
      <rect x="7" y="21" width="50" height="22" rx="11" fill={COLORS.creamLight} stroke={color} strokeWidth={strokeWidth} />
      <path d="M32 22V42" stroke={color} strokeWidth={strokeWidth} />
      <path d="M15 26H25" stroke={accent} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M39 26H48" stroke={accent} strokeWidth={strokeWidth} strokeLinecap="round" />
    </g>
  </Svg>
);

export const SchoolIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.teal,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M8 28L32 10L56 28" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="27" width="38" height="27" rx="5" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M32 36V54M25 54V43H39V54" stroke={color} strokeWidth={strokeWidth - 1} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const WorkIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.coral,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <rect x="7" y="21" width="50" height="32" rx="8" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M23 21V15C23 12 25 10 28 10H36C39 10 41 12 41 15V21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M7 35C20 41 44 41 57 35" stroke={color} strokeWidth={strokeWidth - 1} strokeLinecap="round" />
    <rect x="28" y="33" width="8" height="9" rx="2.5" fill={COLORS.creamLight} stroke={color} strokeWidth="3.5" />
  </Svg>
);

export const PeopleIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.lavender,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <circle cx="23" cy="23" r="9" fill={COLORS.creamLight} stroke={color} strokeWidth={strokeWidth} />
    <circle cx="44" cy="26" r="7" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M7 53C7 42 14 36 23 36C32 36 39 42 39 53" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M40 42C49 42 57 47 57 55" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </Svg>
);

export const ClockIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.yellow,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <circle cx="32" cy="32" r="23" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M32 18V32L42 39" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const PhoneIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.tealLight,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <rect x="16" y="4" width="32" height="56" rx="8" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M27 11H37" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <circle cx="32" cy="52" r="2.6" fill={color} />
  </Svg>
);

export const StampIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.teal,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <circle cx="32" cy="32" r="27" stroke={color} strokeWidth="3" strokeDasharray="4 7" strokeLinecap="round" />
    <circle cx="32" cy="32" r="19" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M23 32L29 39L42 25" stroke={COLORS.creamLight} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CrossIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.coral,
  strokeWidth = 7,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M14 14L50 50M50 14L14 50" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </Svg>
);

export const BookmarkIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.yellow,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M17 7H47V57L32 46L17 57V7Z" fill={accent} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
  </Svg>
);

export const ShareIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.coral,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M8 40C14 22 27 14 42 14V5L58 22L42 39V30C29 30 18 33 8 40Z" fill={accent} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
  </Svg>
);

export const SparkleIcon: React.FC<IconProps> = ({
  size = 32,
  color = COLORS.yellow,
  accent = COLORS.navy,
  strokeWidth = 3.5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path
      d="M32 3C34 22 42 30 61 32C42 34 34 42 32 61C30 42 22 34 3 32C22 30 30 22 32 3Z"
      fill={color}
      stroke={accent}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  </Svg>
);

export const HeadphonesIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.teal,
  strokeWidth = 5.5,
  style,
}) => (
  <Svg size={size} style={style}>
    <path d="M11 40V32C11 20 20 11 32 11C44 11 53 20 53 32V40" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <rect x="6" y="34" width="13" height="20" rx="6" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <rect x="45" y="34" width="13" height="20" rx="6" fill={accent} stroke={color} strokeWidth={strokeWidth} />
  </Svg>
);

export const CheckIcon: React.FC<IconProps> = ({
  size = 48,
  color = COLORS.navy,
  accent = COLORS.teal,
  strokeWidth = 5,
  style,
}) => (
  <Svg size={size} style={style}>
    <circle cx="32" cy="32" r="25" fill={accent} stroke={color} strokeWidth={strokeWidth} />
    <path d="M20 33L28 41L45 23" stroke={COLORS.creamLight} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const MiniPerson: React.FC<{
  variant: 'kid' | 'adult';
  size?: number;
  bg?: string;
  style?: CSSProperties;
}> = ({variant, size = 64, bg = COLORS.tealLight, style}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{display: 'block', ...style}}>
    <circle cx="32" cy="32" r="30" fill={bg} stroke={COLORS.navy} strokeWidth="3.5" />
    {variant === 'kid' ? (
      <>
        <path d="M15 31C15 20 22 14 32 14C42 14 49 20 49 31" fill={COLORS.navy} />
        <circle cx="32" cy="31" r="13" fill={COLORS.skin} stroke={COLORS.navy} strokeWidth="3" />
        <path d="M19 27C22 18 42 17 46 28C40 24 26 23 19 27Z" fill={COLORS.navy} />
        <circle cx="27" cy="32" r="1.9" fill={COLORS.navy} />
        <circle cx="37" cy="32" r="1.9" fill={COLORS.navy} />
        <path d="M27 38C30 41 34 41 37 38" stroke={COLORS.navy} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14 62C14 49 21 44 32 44C43 44 50 49 50 62Z" fill={COLORS.coral} stroke={COLORS.navy} strokeWidth="3" />
        <circle cx="49" cy="17" r="6" fill={COLORS.yellow} stroke={COLORS.navy} strokeWidth="2.5" />
      </>
    ) : (
      <>
        <circle cx="32" cy="30" r="13.5" fill={COLORS.skin} stroke={COLORS.navy} strokeWidth="3" />
        <path d="M18 29C19 17 28 13 36 14C44 15 48 21 46 29C42 22 36 20 30 21C25 22 21 25 18 29Z" fill={COLORS.navy} />
        <circle cx="27" cy="31" r="1.9" fill={COLORS.navy} />
        <circle cx="37" cy="31" r="1.9" fill={COLORS.navy} />
        <path d="M27 37C30 40 34 40 37 37" stroke={COLORS.navy} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M13 62C13 49 21 44 32 44C43 44 51 49 51 62Z" fill={COLORS.teal} stroke={COLORS.navy} strokeWidth="3" />
        <path d="M25 45L32 52L39 45" fill={COLORS.creamLight} stroke={COLORS.navy} strokeWidth="2.5" strokeLinejoin="round" />
      </>
    )}
  </svg>
);
