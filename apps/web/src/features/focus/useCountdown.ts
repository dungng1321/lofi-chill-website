import { useState } from 'react';
import { useTimer } from 'react-timer-hook';

export interface ICountdown {
  hours: number;
  minutes: number;
  seconds: number;
  isRunning: boolean;
  // Set, whether running or paused
  isActive: boolean;
  start: (totalSeconds: number) => void;
  cancel: () => void;
  pause: () => void;
  resume: () => void;
}

const useCountdown = (): ICountdown => {
  const [isActive, setIsActive] = useState(false);
  const { hours, minutes, seconds, isRunning, pause, resume, restart } =
    useTimer({
      expiryTimestamp: new Date(),
      autoStart: false,
      onExpire: () => setIsActive(false),
    });

  return {
    hours,
    minutes,
    seconds,
    isRunning,
    isActive,
    start: (totalSeconds) => {
      if (totalSeconds <= 0) return;
      restart(new Date(Date.now() + totalSeconds * 1000));
      setIsActive(true);
    },
    cancel: () => {
      pause();
      setIsActive(false);
    },
    pause,
    resume,
  };
};

export default useCountdown;
