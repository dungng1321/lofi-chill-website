import { useCallback, useEffect, useRef, useState } from 'react';
import { playChime, unlockChime } from '../utils/chime';

export type Phase = 'focus' | 'break';

export const PHASE_SECONDS: Record<Phase, number> = {
  focus: 25 * 60,
  break: 5 * 60,
};

const KEY = 'pomodoroSessions';

const today = () => new Date().toDateString();

const loadSessions = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    return saved.date === today() && Number.isInteger(saved.count)
      ? (saved.count as number)
      : 0;
  } catch {
    return 0;
  }
};

const saveSessions = (count: number) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ date: today(), count }));
  } catch {
    // Storage is blocked: the count lasts until the page is closed
  }
};

export interface IPomodoro {
  phase: Phase;
  secondsLeft: number;
  isRunning: boolean;
  sessions: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  skipBreak: () => void;
}

const usePomodoro = (): IPomodoro => {
  const [phase, setPhase] = useState<Phase>('focus');
  const [secondsLeft, setSecondsLeft] = useState(PHASE_SECONDS.focus);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(loadSessions);
  // Counting towards a fixed end time stays exact when the browser slows
  // down timers in a background tab
  const endTime = useRef(0);

  const goTo = useCallback((nextPhase: Phase, run: boolean) => {
    endTime.current = Date.now() + PHASE_SECONDS[nextPhase] * 1000;
    setPhase(nextPhase);
    setSecondsLeft(PHASE_SECONDS[nextPhase]);
    setIsRunning(run);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const left = Math.ceil((endTime.current - Date.now()) / 1000);
      if (left > 0) {
        setSecondsLeft(left);
        return;
      }

      clearInterval(interval);
      playChime();
      if (phase === 'focus') {
        // Read again: the day may have changed since the last session
        const count = loadSessions() + 1;
        saveSessions(count);
        setSessions(count);
        goTo('break', true);
      } else {
        // The next session waits for the user to be back
        goTo('focus', false);
      }
    }, 250);
    return () => clearInterval(interval);
  }, [isRunning, phase, goTo]);

  const start = () => {
    unlockChime();
    endTime.current = Date.now() + secondsLeft * 1000;
    setIsRunning(true);
  };

  return {
    phase,
    secondsLeft,
    isRunning,
    sessions,
    start,
    pause: () => setIsRunning(false),
    reset: () => goTo(phase, false),
    skipBreak: () => goTo('focus', false),
  };
};

export default usePomodoro;
