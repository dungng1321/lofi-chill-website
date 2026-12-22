import Digit from '../Digit';
import { IPomodoro } from '../../hooks/usePomodoro';
import './styles.scss';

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
      <div className='timerContainer'>
        <Digit value={Math.floor(secondsLeft / 60)} title='MINUTES' />
        <span className='separatorContainer'>
          <span className='separator' />
          <span className='separator' />
        </span>
        <Digit value={secondsLeft % 60} title='SECONDS' />
      </div>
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
