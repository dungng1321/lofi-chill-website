import { Fragment } from 'react';
import Digit from './Digit';
import styles from './TimerDisplay.module.scss';

export interface ITimerDisplayProps {
  hours?: number;
  minutes: number;
  seconds: number;
}

const TimerDisplay = ({ hours, minutes, seconds }: ITimerDisplayProps) => {
  const parts = [
    { title: 'HOURS', value: hours },
    { title: 'MINUTES', value: minutes },
    { title: 'SECONDS', value: seconds },
  ].filter((part) => part.value !== undefined);

  return (
    <div className={styles.timer}>
      {parts.map(({ title, value }, i) => (
        <Fragment key={title}>
          {i > 0 && (
            <span className={styles.separator}>
              <span className={styles.dot} />
              <span className={styles.dot} />
            </span>
          )}
          <Digit value={value!} title={title} />
        </Fragment>
      ))}
    </div>
  );
};

export default TimerDisplay;
