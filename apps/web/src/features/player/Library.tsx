import { useEffect, useState } from 'react';
import { type Mood, MOODS } from '@lofi/db';
import SearchBox from './SearchBox';
import SongList from './SongList';
import { useSearch } from './songsApi';
import type { Player } from './usePlayer';
import styles from './Library.module.scss';

const names: Record<Mood, string> = {
  chill: 'Chill',
  jazzy: 'Jazzy',
  sleep: 'Sleep',
};

const TYPING_PAUSE = 250;

/** The text once the visitor stops typing for a moment */
const useSettled = (text: string) => {
  const [settled, setSettled] = useState(text);
  useEffect(() => {
    const timeout = setTimeout(() => setSettled(text), TYPING_PAUSE);
    return () => clearTimeout(timeout);
  }, [text]);
  return settled;
};

const Library = ({ player }: { player: Player }) => {
  const { listed, mood, play, showMood, song } = player;
  const [text, setText] = useState('');
  const search = text.trim();
  const results = useSearch(useSettled(search));

  return (
    <div className={styles.library}>
      <SearchBox text={text} onChange={setText} />
      <div className={styles.moods} role='group' aria-label='Mood'>
        {MOODS.map((id) => (
          <button
            key={id}
            data-mood={id}
            aria-pressed={!search && mood === id}
            onClick={() => {
              setText('');
              showMood(id);
            }}
          >
            {names[id]}
          </button>
        ))}
      </div>
      <div className={styles.sheet} data-mood={mood}>
        {search && results?.length === 0 ? (
          <p>No songs found. Try another title or artist.</p>
        ) : (
          <SongList
            songs={search ? (results ?? []) : listed}
            current={song}
            onPick={play}
          />
        )}
      </div>
    </div>
  );
};

export default Library;
