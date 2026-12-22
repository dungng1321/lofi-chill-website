import { RefObject, useEffect, useState } from 'react';
import Slider from '@mui/material/Slider';
import styles from './SongProgress.module.scss';

export interface ISongProgressProps {
  audioElement: RefObject<HTMLAudioElement | null>;
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

const SongProgress = ({ audioElement }: ISongProgressProps) => {
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioElement.current!;
    const update = () => {
      setTime(audio.currentTime);
      // NaN until the song's details are loaded
      setDuration(audio.duration || 0);
    };
    const events = ['timeupdate', 'durationchange', 'emptied'];
    update();
    events.forEach((event) => audio.addEventListener(event, update));
    return () =>
      events.forEach((event) => audio.removeEventListener(event, update));
  }, [audioElement]);

  const seek = (_: Event, value: number | number[]) => {
    audioElement.current!.currentTime = value as number;
    setTime(value as number);
  };

  return (
    <div className={styles.songProgress}>
      <span>{formatTime(time)}</span>
      <Slider
        size='small'
        aria-label='Song progress'
        getAriaValueText={formatTime}
        disabled={!duration}
        max={duration || 1}
        value={Math.min(time, duration)}
        onChange={seek}
      />
      <span>{formatTime(duration)}</span>
    </div>
  );
};

export default SongProgress;
