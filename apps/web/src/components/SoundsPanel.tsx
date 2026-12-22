import NoiseMixes from '@/features/noise/NoiseMixes';
import NoiseSliders from '@/features/noise/NoiseSliders';
import Panel from './Panel';

const SoundsPanel = () => (
  <Panel>
    <h4>Background sounds</h4>
    <NoiseMixes />
    <NoiseSliders />
  </Panel>
);

export default SoundsPanel;
