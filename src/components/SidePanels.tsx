import { useState } from 'react';
import FocusClock from '@/features/focus/FocusClock';
import { toggleFocusMode } from '@/features/focus/focusModeSlice';
import FocusPanel from '@/features/focus/FocusPanel';
import useCountdown from '@/features/focus/useCountdown';
import useIdle from '@/features/focus/useIdle';
import usePomodoro from '@/features/focus/usePomodoro';
import useShortcut from '@/hooks/useShortcut';
import { useAppDispatch, useAppSelector } from '@/store/store';
import MoodPanel from './MoodPanel';
import './SidePanels.scss';

type Panel = 'mood' | 'focus';

const buttons: { id: Panel; name: string; icon: string }[] = [
  { id: 'mood', name: 'Mood', icon: 'fa-sliders-h' },
  { id: 'focus', name: 'Focus Mode', icon: 'fa-book-reader' },
];

const SidePanels = () => {
  const dispatch = useAppDispatch();
  const { enabled } = useAppSelector((state) => state.focusMode);
  const [openPanel, setOpenPanel] = useState<Panel | null>(null);
  // The timers live here so they keep running when the panel is closed
  const pomodoro = usePomodoro();
  const countdown = useCountdown();
  const isIdle = useIdle(enabled);
  useShortcut(['f'], () => dispatch(toggleFocusMode()));

  const clockProps = () => {
    if (pomodoro.isRunning) {
      return {
        secondsLeft: pomodoro.secondsLeft,
        label: pomodoro.phase === 'focus' ? 'Time to focus' : 'Take a break',
      };
    }
    if (countdown.isActive && countdown.isRunning) {
      const { hours, minutes, seconds } = countdown;
      return { secondsLeft: hours * 3600 + minutes * 60 + seconds };
    }
    return {};
  };

  return (
    <>
      {isIdle && <FocusClock {...clockProps()} />}
      <div className={`modifier ${openPanel ?? ''}`}>
        {buttons.map(({ id, name, icon }) => (
          <button
            key={id}
            className={`modifier__icon ${openPanel === id ? 'active' : ''}`}
            aria-label={name}
            aria-expanded={openPanel === id}
            onClick={() => setOpenPanel(openPanel === id ? null : id)}
          >
            <i className={`fas ${icon} fa-2x`}></i>
          </button>
        ))}
      </div>
      {openPanel === 'mood' && <MoodPanel />}
      {openPanel === 'focus' && (
        <FocusPanel pomodoro={pomodoro} countdown={countdown} />
      )}
    </>
  );
};

export default SidePanels;
