import { useRef, useState } from 'react';
import {
  IconDefinition,
  faBookOpenReader,
  faSliders,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import FocusClock from '@/features/focus/FocusClock';
import { toggleFocusMode } from '@/features/focus/focusModeSlice';
import FocusPanel from '@/features/focus/FocusPanel';
import useCountdown from '@/features/focus/useCountdown';
import useIdle from '@/features/focus/useIdle';
import usePomodoro from '@/features/focus/usePomodoro';
import useDismiss from '@/hooks/useDismiss';
import useShortcut from '@/hooks/useShortcut';
import { useAppDispatch, useAppSelector } from '@/store/store';
import MoodPanel from './MoodPanel';
import styles from './SidePanels.module.scss';

type Panel = 'mood' | 'focus';

const buttons: { id: Panel; name: string; icon: IconDefinition }[] = [
  { id: 'mood', name: 'Mood', icon: faSliders },
  { id: 'focus', name: 'Focus Mode', icon: faBookOpenReader },
];

const SidePanels = () => {
  const dispatch = useAppDispatch();
  const { enabled } = useAppSelector((state) => state.focusMode);
  const [openPanel, setOpenPanel] = useState<Panel | null>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  useDismiss(wrapper, openPanel !== null, () => setOpenPanel(null));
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
    // The clock is inside too: the tap that wakes the page keeps the panel open
    <div ref={wrapper}>
      {isIdle && <FocusClock {...clockProps()} />}
      <div className={`${styles.bar} ${openPanel ? styles.open : ''}`}>
        {buttons.map(({ id, name, icon }) => (
          <button
            key={id}
            className={styles.barButton}
            aria-label={name}
            aria-expanded={openPanel === id}
            onClick={() => setOpenPanel(openPanel === id ? null : id)}
          >
            <FontAwesomeIcon icon={icon} size='2x' />
          </button>
        ))}
      </div>
      {openPanel === 'mood' && <MoodPanel />}
      {openPanel === 'focus' && (
        <FocusPanel pomodoro={pomodoro} countdown={countdown} />
      )}
    </div>
  );
};

export default SidePanels;
