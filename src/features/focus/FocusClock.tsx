import { useEffect, useState } from 'react';
import styles from './FocusClock.module.scss';

export interface IFocusClockProps {
  // Seconds left on the running timer, if there is one
  secondsLeft?: number;
  label?: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

const formatTimer = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours ? `${hours}:` : ''}${pad(minutes)}:${pad(seconds % 60)}`;
};

// Covers the page while the controls are hidden
const FocusClock = ({ secondsLeft, label }: IFocusClockProps) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // The class hides every control, wherever it is on the page
    document.body.classList.add('focusMode');
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => {
      document.body.classList.remove('focusMode');
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={styles.clock} role='timer'>
      <span className={styles.time}>
        {secondsLeft === undefined
          ? `${pad(now.getHours())}:${pad(now.getMinutes())}`
          : formatTimer(secondsLeft)}
      </span>
      {label && <span>{label}</span>}
    </div>
  );
};

export default FocusClock;
