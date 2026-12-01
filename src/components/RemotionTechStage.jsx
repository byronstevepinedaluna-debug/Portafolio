import { Player } from '@remotion/player';
import TechExplainerComposition from '../remotion/TechExplainerComposition';

export default function RemotionTechStage({ item, words, durationInFrames }) {
  return (
    <Player
      component={TechExplainerComposition}
      inputProps={{ item, words }}
      durationInFrames={durationInFrames}
      compositionWidth={1280}
      compositionHeight={720}
      fps={30}
      controls
      showVolumeControls
      loop={false}
      acknowledgeRemotionLicense
      style={{ width: '100%', height: '100%' }}
    />
  );
}
