import ScenePicker from '@/features/scene/ScenePicker';
import WeatherPicker from '@/features/scene/WeatherPicker';
import Panel from './Panel';

const ScenePanel = () => (
  <Panel fitContent>
    <h4>Scene</h4>
    <ScenePicker />
    <WeatherPicker />
  </Panel>
);

export default ScenePanel;
