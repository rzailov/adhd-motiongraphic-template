import {Audio, Sequence, staticFile} from 'remotion';

type SfxProps = {
  at: number;
  name: 'pop' | 'pop-low' | 'whoosh' | 'stamp' | 'chime' | 'paper' | 'tick';
  volume?: number;
};

/** Plays a short SFX at a local frame (relative to the parent Sequence). */
export const Sfx: React.FC<SfxProps> = ({at, name, volume = 0.5}) => {
  return (
    <Sequence
      from={Math.max(0, Math.round(at))}
      durationInFrames={110}
      layout="none"
    >
      <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );
};
