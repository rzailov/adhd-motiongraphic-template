import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

loadFont({
  family: 'Bricolage Grotesque',
  url: staticFile('fonts/BricolageGrotesque.ttf'),
  weight: '200 800',
  style: 'normal',
});

loadFont({
  family: 'Plus Jakarta Sans',
  url: staticFile('fonts/PlusJakartaSans.ttf'),
  weight: '200 800',
  style: 'normal',
});
