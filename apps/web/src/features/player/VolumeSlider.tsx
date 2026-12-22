import { faVolumeLow } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Slider from '@mui/material/Slider';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { changeVolume } from './volumeSlice';
import styles from './Deck.module.scss';

const VolumeSlider = () => {
  const dispatch = useAppDispatch();
  const { volume } = useAppSelector((state) => state.volume);

  return (
    <div className={styles.volume}>
      <FontAwesomeIcon icon={faVolumeLow} />
      <Slider
        size='small'
        aria-label='Volume'
        value={volume}
        onChange={(_, value) => dispatch(changeVolume(value as number))}
      />
    </div>
  );
};

export default VolumeSlider;
