import {Composition} from 'remotion';
import './fonts';
import {FPS, TOTAL_FRAMES} from './data/timing';
import {Video} from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ADHDTikTok"
      component={Video}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
