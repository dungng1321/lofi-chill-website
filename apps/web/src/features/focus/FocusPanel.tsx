import { useState } from 'react';
import Panel from '@/components/Panel';
import TodoList from '@/features/todo/TodoList';
import { useAppDispatch, useAppSelector } from '@/store/store';
import CountdownTimer from './CountdownTimer';
import { toggleFocusMode } from './focusModeSlice';
import Pomodoro from './Pomodoro';
import { ICountdown } from './useCountdown';
import { IPomodoro } from './usePomodoro';
import styles from './FocusPanel.module.scss';

export interface IFocusPanelProps {
  pomodoro: IPomodoro;
  countdown: ICountdown;
}

const FocusPanel = ({ pomodoro, countdown }: IFocusPanelProps) => {
  const dispatch = useAppDispatch();
  const { enabled } = useAppSelector((state) => state.focusMode);
  // Reopening the panel shows the timer in use
  const [tab, setTab] = useState<'pomodoro' | 'custom'>(
    countdown.isActive ? 'custom' : 'pomodoro'
  );

  return (
    <Panel fitContent>
      <h4>Focus Mode</h4>
      <div className={styles.timerTabs}>
        <button
          aria-pressed={tab === 'pomodoro'}
          onClick={() => setTab('pomodoro')}
        >
          Pomodoro
        </button>
        <button
          aria-pressed={tab === 'custom'}
          onClick={() => setTab('custom')}
        >
          Custom timer
        </button>
      </div>
      {tab === 'pomodoro' ? (
        <Pomodoro {...pomodoro} />
      ) : (
        <CountdownTimer {...countdown} />
      )}
      <label className={styles.focusSwitch}>
        <input
          type='checkbox'
          checked={enabled}
          onChange={() => dispatch(toggleFocusMode())}
        />
        Hide controls when idle (F)
      </label>
      <h4>To do list</h4>
      <TodoList />
    </Panel>
  );
};

export default FocusPanel;
