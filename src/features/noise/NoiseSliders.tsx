import Slider from '@mui/material/Slider';
import { changeRainVolume } from '@/features/scene/rainSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { noises } from './noises';
import { changeNoiseVolume } from './noiseSlice';
import styles from './NoiseSliders.module.scss';

interface INoiseSliderProps {
  name: string;
  volume: number;
  onChange: (volume: number) => void;
}

const NoiseSlider = ({ name, volume, onChange }: INoiseSliderProps) => (
  <div className={styles.noiseOption}>
    <p>{name}</p>
    <Slider
      className={styles.slider}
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
    <div className={styles.sliders}>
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
