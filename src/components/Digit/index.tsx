import './styles.scss';

export interface IDigitProps {
  value: number;
  title: string;
}

const Digit = ({ value, title }: IDigitProps) => {
  const [leftDigit, rightDigit] = String(value).padStart(2, '0');
  return (
    <div className='containerWrap'>
      <span className='title'>{title}</span>
      <div className='digitContainer'>
        <span className='singleDigit'>{leftDigit}</span>
        <span className='singleDigit'>{rightDigit}</span>
      </div>
    </div>
  );
};

export default Digit;
