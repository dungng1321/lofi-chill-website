import { useRef, useState } from 'react';
import {
  IconDefinition,
  faBookOpenReader,
  faHouse,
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
import ScenePanel from './ScenePanel';
import SoundsPanel from './SoundsPanel';
import Tip from './Tip';
import styles from './SidePanels.module.scss';

type Panel = 'sounds' | 'focus' | 'scene';

const buttons: {
  id: Panel;
  name: string;
  tip: string;
  icon: IconDefinition;
}[] = [
  { id: 'sounds', name: 'Sounds', tip: 'Rain, fire and more', icon: faSliders },
  {
    id: 'focus',
    name: 'Focus',
    tip: 'Timer and to-do list',
    icon: faBookOpenReader,
  },
  { id: 'scene', name: 'Scene', tip: 'Place and weather', icon: faHouse },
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
      <div className={styles.bar}>
        {buttons.map(({ id, name, tip, icon }) => (
          <Tip key={id} text={openPanel ? '' : tip}>
            <button
              aria-expanded={openPanel === id}
              onClick={() => setOpenPanel(openPanel === id ? null : id)}
            >
              <FontAwesomeIcon icon={icon} />
              {name}
            </button>
          </Tip>
        ))}
      </div>
      {openPanel === 'sounds' && <SoundsPanel />}
      {openPanel === 'focus' && (
        <FocusPanel pomodoro={pomodoro} countdown={countdown} />
      )}
      {openPanel === 'scene' && <ScenePanel />}
    </div>
  );
};

export default SidePanels;
