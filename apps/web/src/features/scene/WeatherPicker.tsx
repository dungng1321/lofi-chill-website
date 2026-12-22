import { faCloudRain, faMoon } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Tip from '@/components/Tip';
import useSceneControls from './useSceneControls';
import styles from './ScenePicker.module.scss';

const WeatherPicker = () => {
  const { isAlwaysNight, isNight, isRaining, toggleNight, toggleRain } =
    useSceneControls();

  return (
    <div className={styles.scenes}>
      <Tip
        text={
          isAlwaysNight
            ? 'Always night at the campsite'
            : isNight
              ? 'Switch to day'
              : 'Switch to night'
        }
        shortcut={isAlwaysNight ? undefined : 'D'}
      >
        <button
          aria-pressed={isNight}
          // Not "disabled", which would also hide the reason in the tooltip
          aria-disabled={isAlwaysNight}
          onClick={toggleNight}
        >
          <FontAwesomeIcon icon={faMoon} />
          Night
        </button>
      </Tip>
      <Tip text={isRaining ? 'Stop the rain' : 'Let it rain'} shortcut='R'>
        <button aria-pressed={isRaining} onClick={toggleRain}>
          <FontAwesomeIcon icon={faCloudRain} />
          Rain
        </button>
      </Tip>
    </div>
  );
};

export default WeatherPicker;
