import { faCloudRain } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Tip from '@/components/Tip';
import useShortcut from '@/hooks/useShortcut';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { changeRainVolume } from './rainSlice';
import styles from './RainButton.module.scss';

const RainButton = () => {
  const dispatch = useAppDispatch();
  const { volume } = useAppSelector((state) => state.rain);

  const toggleRain = () => {
    dispatch(changeRainVolume(volume > 0 ? 0 : 30));
  };

  useShortcut(['r'], toggleRain);

  return (
    <div className={styles.rain}>
      <Tip
        text={volume > 0 ? 'Stop the rain' : 'Let it rain'}
        shortcut='R'
        placement='bottom'
      >
        <button
          className={styles.button}
          aria-label='Rain'
          aria-pressed={volume > 0}
          onClick={toggleRain}
        >
          <FontAwesomeIcon icon={faCloudRain} />
        </button>
      </Tip>
    </div>
  );
};

export default RainButton;
