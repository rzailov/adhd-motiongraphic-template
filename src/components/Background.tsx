import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const driftA = Math.sin(frame / 150) * 22;
  const driftB = Math.cos(frame / 190) * 18;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.cream, overflow: 'hidden'}}>
      {/* dotted paper grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(29, 42, 68, 0.085) 1.8px, transparent 2px)',
          backgroundSize: '38px 38px',
        }}
      />
      {/* soft warm blobs */}
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          left: -300 + driftA,
          top: -260 + driftB,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,122,89,0.30) 0%, rgba(255,122,89,0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          right: -360 - driftB,
          bottom: -200 + driftA,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 50% 50%, rgba(42,157,143,0.26) 0%, rgba(42,157,143,0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 560,
          height: 560,
          left: 520 - driftA,
          top: 620 + driftB,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 50% 50%, rgba(246,189,96,0.28) 0%, rgba(246,189,96,0) 68%)',
        }}
      />
    </AbsoluteFill>
  );
};
