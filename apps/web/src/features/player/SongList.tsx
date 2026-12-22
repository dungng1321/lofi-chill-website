import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { Song } from '@lofi/db';
import Tip from '@/components/Tip';
import formatTime from './formatTime';
import styles from './Library.module.scss';

interface ISongListProps {
  songs: Song[];
  current: Song;
  onPick: (song: Song) => void;
}

const SongList = ({ songs, current, onPick }: ISongListProps) => (
  <ul className={styles.songs} aria-label='Songs'>
    {songs.map((song) => (
      <li
        key={song.id}
        data-mood={song.mood}
        aria-current={song.id === current.id}
      >
        <button onClick={() => onPick(song)}>
          <span className={styles.title}>{song.title}</span>
          <span className={styles.artist}>{song.artist}</span>
          <span className={styles.duration}>
            {song.duration !== null && formatTime(song.duration)}
          </span>
        </button>
        {song.sourceUrl && (
          <Tip text='Page of this song'>
            <a
              href={song.sourceUrl}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`Page of ${song.title}`}
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          </Tip>
        )}
      </li>
    ))}
  </ul>
);

export default SongList;
