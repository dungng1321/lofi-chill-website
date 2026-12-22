import {
  IconDefinition,
  faGuitar,
  faMoon,
  faMugSaucer,
  faVolumeHigh,
  faVolumeLow,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { changeMood } from './moodSlice';
import { Mood } from './songs';
import { changeVolume } from './volumeSlice';
import styles from './MoodPicker.module.scss';

const moods: { id: Mood; name: string; icon: IconDefinition }[] = [
  { id: 'sleep', name: 'Sleep', icon: faMoon },
  { id: 'jazzy', name: 'Jazzy', icon: faGuitar },
  { id: 'chill', name: 'Chill', icon: faMugSaucer },
];

const MoodPicker = () => {
  const dispatch = useAppDispatch();
  const { mood } = useAppSelector((state) => state.mood);
  const { volume } = useAppSelector((state) => state.volume);

  return (
    <>
      <div className={styles.options}>
        {moods.map(({ id, name, icon }) => (
          <button
            key={id}
            aria-pressed={mood === id}
            onClick={() => dispatch(changeMood(id))}
            className={styles.item}
          >
            <FontAwesomeIcon icon={icon} size='2x' />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className={styles.volume}>
        <Stack spacing={2} direction='row' sx={{ mb: 1, alignItems: 'center' }}>
          <FontAwesomeIcon icon={faVolumeLow} size='lg' />
          <Slider
            className={styles.volumeSlider}
            aria-label='Volume'
            value={volume}
            onChange={(_, value) => dispatch(changeVolume(value as number))}
          />
          <FontAwesomeIcon icon={faVolumeHigh} size='lg' />
        </Stack>
      </div>
    </>
  );
};

export default MoodPicker;
