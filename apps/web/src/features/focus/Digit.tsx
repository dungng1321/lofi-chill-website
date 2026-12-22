import styles from './Digit.module.scss';

export interface IDigitProps {
  value: number;
  title: string;
}

const Digit = ({ value, title }: IDigitProps) => {
  const [leftDigit, rightDigit] = String(value).padStart(2, '0');
  return (
    <div className={styles.digit}>
      <span className={styles.title}>{title}</span>
      <div className={styles.digitContainer}>
        <span className={styles.singleDigit}>{leftDigit}</span>
        <span className={styles.singleDigit}>{rightDigit}</span>
      </div>
    </div>
  );
};

export default Digit;
