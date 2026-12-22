import {
  faBackwardStep,
  faForwardStep,
  faPause,
  faPlay,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Tip from '@/components/Tip';
import useShortcut from '@/hooks/useShortcut';
import Cassette from './Cassette';
import SongProgress from './SongProgress';
import useMediaSession from './useMediaSession';
import type { Player } from './usePlayer';
import useSongTime from './useSongTime';
import VolumeSlider from './VolumeSlider';
import styles from './Deck.module.scss';

const Deck = ({ player }: { player: Player }) => {
  const { audioRef, audioProps, isPlaying, skip, song, togglePlay } = player;
  const { time, duration, seek } = useSongTime(audioRef);

  useMediaSession(player);
  useShortcut([' ', 'k'], togglePlay);
  useShortcut(['n'], () => skip(1));
  useShortcut(['p'], () => skip(-1));

  return (
    <div className={styles.deck}>
      <audio ref={audioRef} data-music {...audioProps} />
      <Cassette
        song={song}
        isPlaying={isPlaying}
        progress={duration ? Math.min(time / duration, 1) : 0}
      />
      <SongProgress time={time} duration={duration} seek={seek} />
      <div className={styles.controls}>
        <Tip text='Previous song' shortcut='P'>
          <button
            className={styles.key}
            aria-label='Previous song'
            onClick={() => skip(-1)}
          >
            <FontAwesomeIcon icon={faBackwardStep} />
          </button>
        </Tip>
        <Tip text={isPlaying ? 'Pause' : 'Play'} shortcut='Space'>
          <button
            className={`${styles.key} ${styles.play} ${isPlaying ? styles.pressed : ''}`}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            onClick={togglePlay}
          >
            <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
          </button>
        </Tip>
        <Tip text='Next song' shortcut='N'>
          <button
            className={styles.key}
            aria-label='Next song'
            onClick={() => skip(1)}
          >
            <FontAwesomeIcon icon={faForwardStep} />
          </button>
        </Tip>
        <VolumeSlider />
      </div>
    </div>
  );
};

export default Deck;
