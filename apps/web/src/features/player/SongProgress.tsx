import Slider from '@mui/material/Slider';
import formatTime from './formatTime';
import styles from './Deck.module.scss';

interface ISongProgressProps {
  time: number;
  duration: number;
  seek: (seconds: number) => void;
}

const SongProgress = ({ time, duration, seek }: ISongProgressProps) => (
  <div className={styles.progress}>
    <span>{formatTime(time)}</span>
    <Slider
      size='small'
      aria-label='Song progress'
      getAriaValueText={formatTime}
      disabled={!duration}
      max={duration || 1}
      value={Math.min(time, duration)}
      onChange={(_, value) => seek(value as number)}
    />
    <span>{formatTime(duration)}</span>
  </div>
);

export default SongProgress;
