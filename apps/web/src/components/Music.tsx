import { AUTHOR, AUTHOR_GITHUB_LINK } from '@/config';
import Deck from '@/features/player/Deck';
import Library from '@/features/player/Library';
import usePlayer from '@/features/player/usePlayer';
import styles from './Music.module.scss';

const Music = () => {
  const player = usePlayer();
  const { sourceUrl, licenseUrl } = player.song;
  const isFromJamendo = sourceUrl?.includes('jamendo.com');

  return (
    <main className={styles.music}>
      <Deck player={player} />
      <Library player={player} />
      <footer className={styles.credits}>
        <span>
          {sourceUrl && (
            <a href={sourceUrl} target='_blank' rel='noopener noreferrer'>
              {isFromJamendo ? 'Music from Jamendo' : 'Song page'}
            </a>
          )}
          {licenseUrl && (
            <a href={licenseUrl} target='_blank' rel='noopener noreferrer'>
              Licence
            </a>
          )}
        </span>
        <span>
          Made by{' '}
          <a
            href={AUTHOR_GITHUB_LINK}
            target='_blank'
            rel='noopener noreferrer'
          >
            {AUTHOR}
          </a>
        </span>
      </footer>
    </main>
  );
};

export default Music;
