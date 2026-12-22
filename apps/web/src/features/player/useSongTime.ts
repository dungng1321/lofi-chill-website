import { RefObject, useEffect, useState } from 'react';

const useSongTime = (audioRef: RefObject<HTMLAudioElement | null>) => {
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current!;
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
  }, [audioRef]);

  const seek = (seconds: number) => {
    audioRef.current!.currentTime = seconds;
    setTime(seconds);
  };

  return { time, duration, seek };
};

export default useSongTime;
