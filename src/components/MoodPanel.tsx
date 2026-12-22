import NoiseMixes from '@/features/noise/NoiseMixes';
import NoiseSliders from '@/features/noise/NoiseSliders';
import MoodPicker from '@/features/player/MoodPicker';
import ScenePicker from '@/features/scene/ScenePicker';
import Panel from './Panel';

const MoodPanel = () => (
  <Panel>
    <h4>Mood</h4>
    <MoodPicker />
    <h5>Scene</h5>
    <ScenePicker />
    <h5>Background Noise</h5>
    <NoiseMixes />
    <NoiseSliders />
  </Panel>
);

export default MoodPanel;
