import TimerDisplay from './TimerDisplay';
import { IPomodoro } from './usePomodoro';
import './Pomodoro.scss';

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
    <div className='pomodoro'>
      <p className='pomodoro__phase'>
        {phase === 'focus' ? 'Time to focus' : 'Take a break'}
      </p>
      <TimerDisplay
        minutes={Math.floor(secondsLeft / 60)}
        seconds={secondsLeft % 60}
      />
      <div>
        <button className='buttonTimer' onClick={isRunning ? pause : start}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button className='buttonTimer' onClick={reset}>
          Reset
        </button>
        {phase === 'break' && (
          <button className='buttonTimer' onClick={skipBreak}>
            Skip break
          </button>
        )}
      </div>
      <p>Sessions today: {sessions}</p>
    </div>
  );
};

export default Pomodoro;
