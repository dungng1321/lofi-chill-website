import Slider from '@mui/material/Slider';
import { changeRainVolume } from '@/features/scene/rainSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { noises } from './noises';
import { changeNoiseVolume } from './noiseSlice';
import './NoiseSliders.scss';

interface INoiseSliderProps {
  name: string;
  volume: number;
  onChange: (volume: number) => void;
}

const NoiseSlider = ({ name, volume, onChange }: INoiseSliderProps) => (
  <div className='noise-option'>
    <p>{name}</p>
    <Slider
      className='slider'
      aria-label={name}
      value={volume}
      onChange={(_, value) => onChange(value as number)}
    />
  </div>
);

const NoiseSliders = () => {
  const dispatch = useAppDispatch();
  const { volumes } = useAppSelector((state) => state.noise);
  const { volume: rainVolume } = useAppSelector((state) => state.rain);

  return (
    <div className='backgroundNoise'>
      <NoiseSlider
        name='City rain'
        volume={rainVolume}
        onChange={(volume) => dispatch(changeRainVolume(volume))}
      />
      {noises.map(({ id, name }) => (
        <NoiseSlider
          key={id}
          name={name}
          volume={volumes[id] || 0}
          onChange={(value) => dispatch(changeNoiseVolume({ id, value }))}
        />
      ))}
    </div>
  );
};

export default NoiseSliders;
