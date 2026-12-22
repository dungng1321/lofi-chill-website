import type { ComponentProps } from 'react';
import styles from './TimerButton.module.scss';

const TimerButton = (props: ComponentProps<'button'>) => (
  <button className={styles.button} {...props} />
);

export default TimerButton;
