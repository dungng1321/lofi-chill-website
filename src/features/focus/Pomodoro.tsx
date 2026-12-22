import TimerButton from './TimerButton';
import TimerDisplay from './TimerDisplay';
import { IPomodoro } from './usePomodoro';
import styles from './Pomodoro.module.scss';

const Pomodoro = ({
  phase,
  secondsLeft,
  isRunning,
  sessions,
  start,
  pause,
  reset,
  skipBreak,
}: IPomodoro) => {
  return (
    <div className={styles.pomodoro}>
      <p className={styles.phase}>
        {phase === 'focus' ? 'Time to focus' : 'Take a break'}
      </p>
      <TimerDisplay
        minutes={Math.floor(secondsLeft / 60)}
        seconds={secondsLeft % 60}
      />
      <div>
        <TimerButton onClick={isRunning ? pause : start}>
          {isRunning ? 'Pause' : 'Start'}
        </TimerButton>
        <TimerButton onClick={reset}>
          Reset
        </TimerButton>
        {phase === 'break' && (
          <TimerButton onClick={skipBreak}>
            Skip break
          </TimerButton>
        )}
      </div>
      <p>Sessions today: {sessions}</p>
    </div>
  );
};

export default Pomodoro;
