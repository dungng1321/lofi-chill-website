import { useState } from 'react';
import TimerButton from './TimerButton';
import TimerDisplay from './TimerDisplay';
import { ICountdown } from './useCountdown';
import styles from './CountdownTimer.module.scss';

const fields = [
  { unit: 'hour', max: 24, seconds: 3600 },
  { unit: 'min', max: 60, seconds: 60 },
  { unit: 'sec', max: 60, seconds: 1 },
];

const CountdownTimer = ({
  hours,
  minutes,
  seconds,
  isRunning,
  isActive,
  start,
  cancel,
  pause,
  resume,
}: ICountdown) => {
  const [values, setValues] = useState([0, 0, 0]);

  if (isActive) {
    return (
      <div className={styles.countdown}>
        <TimerDisplay hours={hours} minutes={minutes} seconds={seconds} />
        <div>
          <TimerButton onClick={cancel}>
            Cancel
          </TimerButton>
          <TimerButton onClick={isRunning ? pause : resume}>
            {isRunning ? 'Pause' : 'Resume'}
          </TimerButton>
        </div>
      </div>
    );
  }

  const total = fields.reduce(
    (sum, field, i) => sum + values[i] * field.seconds,
    0
  );

  return (
    <div className={styles.countdown}>
      <div className={styles.input}>
        {fields.map(({ unit, max }, i) => (
          <label key={unit}>
            <input
              className={styles.numberInput}
              type='number'
              value={values[i]}
              onChange={(e) =>
                setValues(values.map((v, j) => (j === i ? +e.target.value : v)))
              }
              max={max}
              min={0}
            />
            <span>{unit}</span>
          </label>
        ))}
      </div>
      <TimerButton onClick={() => start(total)}>
        Set Timer
      </TimerButton>
    </div>
  );
};

export default CountdownTimer;
