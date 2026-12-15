import type {CSSProperties, ReactNode} from 'react';
import {COLORS, shadow} from '../theme';

type StickyNoteProps = {
  width: number;
  height: number;
  color?: string;
  rotate?: number;
  tape?: boolean;
  tapeColor?: string;
  shadowColor?: string;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
};

export const StickyNote: React.FC<StickyNoteProps> = ({
  width,
  height,
  color = COLORS.yellow,
  rotate = -3,
  tape = true,
  tapeColor = 'rgba(255,255,255,0.62)',
  shadowColor = COLORS.navy,
  children,
  style,
  className,
}) => {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        width,
        height,
        background: color,
        border: `4px solid ${COLORS.navy}`,
        borderRadius: 22,
        boxShadow: shadow(shadowColor, 8, 10),
        transform: `rotate(${rotate}deg)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {tape ? (
        <div
          style={{
            position: 'absolute',
            top: -22,
            left: '50%',
            width: Math.min(150, width * 0.36),
            height: 40,
            transform: 'translateX(-50%) rotate(-2deg)',
            background: tapeColor,
            border: '2px solid rgba(29,42,68,0.16)',
            borderRadius: 4,
            boxShadow: '0 2px 0 rgba(29,42,68,0.08)',
          }}
        />
      ) : null}
      {children}
    </div>
  );
};
