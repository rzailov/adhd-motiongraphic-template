import type {CSSProperties} from 'react';
import {getLength, getPointAtLength} from '@remotion/paths';
import {COLORS} from '../theme';

type ThreadProps = {
  d: string;
  progress: number;
  color?: string;
  width?: number;
  opacity?: number;
  dot?: boolean;
  dotted?: boolean;
  dotColor?: string;
  style?: CSSProperties;
};

/**
 * Signature "benang perhatian": a hand-drawn looking thread that draws itself
 * along an SVG path. Must be rendered inside an <svg>.
 */
export const Thread: React.FC<ThreadProps> = ({
  d,
  progress,
  color = COLORS.coral,
  width = 9,
  opacity = 1,
  dot = false,
  dotted = false,
  dotColor = COLORS.cream,
  style,
}) => {
  const p = Math.min(1, Math.max(0, progress));
  if (p <= 0) return null;

  if (dotted) {
    return (
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={`${width * 0.6} ${width * 3.2}`}
        opacity={opacity * p}
        style={style}
      />
    );
  }

  let tip: {x: number; y: number} | null = null;
  if (dot && p > 0.02 && p < 0.995) {
    try {
      const len = getLength(d);
      tip = getPointAtLength(d, len * p);
    } catch {
      tip = null;
    }
  }

  return (
    <g style={style}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
        opacity={opacity}
      />
      {dot && tip ? (
        <circle
          cx={tip.x}
          cy={tip.y}
          r={width * 0.95}
          fill={dotColor}
          stroke={color}
          strokeWidth={width * 0.55}
        />
      ) : null}
    </g>
  );
};
