import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { changeMood } from './moodSlice';
import { Mood } from './songs';
import { changeVolume } from './volumeSlice';
import './MoodPicker.scss';

const moods: { id: Mood; name: string; icon: string }[] = [
  { id: 'sleep', name: 'Sleep', icon: 'fa-moon' },
  { id: 'jazzy', name: 'Jazzy', icon: 'fa-guitar' },
  { id: 'chill', name: 'Chill', icon: 'fa-coffee' },
];

const MoodPicker = () => {
  const dispatch = useAppDispatch();
  const { mood } = useAppSelector((state) => state.mood);
  const { volume } = useAppSelector((state) => state.volume);

  return (
    <>
      <div className='options'>
        {moods.map(({ id, name, icon }) => (
          <button
            key={id}
            aria-pressed={mood === id}
            onClick={() => dispatch(changeMood(id))}
            className={`item ${mood === id ? 'active' : ''}`}
          >
            <i className={`fas ${icon} fa-2x`}></i>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className='volume'>
        <Stack spacing={2} direction='row' sx={{ mb: 1, alignItems: 'center' }}>
          <i className='fas fa-volume-down fa-lg'></i>
          <Slider
            className='volume-slider'
            aria-label='Volume'
            value={volume}
            onChange={(_, value) => dispatch(changeVolume(value as number))}
          />
          <i className='fas fa-volume-up fa-lg'></i>
        </Stack>
      </div>
    </>
  );
};

export default MoodPicker;
