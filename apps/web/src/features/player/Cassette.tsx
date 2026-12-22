import type { Song } from '@lofi/db';
import styles from './Cassette.module.scss';

interface ICassetteProps {
  song: Song;
  isPlaying: boolean;
  /** From 0 to 1 */
  progress: number;
}

const HUB = 17;
const FULL = 40;

// The tape keeps its area while it moves from one reel to the other
const radius = (share: number) =>
  Math.sqrt(HUB ** 2 + share * (FULL ** 2 - HUB ** 2));

const Reel = ({ x, share }: { x: number; share: number }) => (
  <>
    <circle cx={x} cy='104' r={radius(share)} className={styles.tape} />
    <g className={styles.reel}>
      <circle cx={x} cy='104' r={HUB} className={styles.paper} />
      <circle cx={x} cy='104' r='12' className={styles.hole} />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <rect
          key={angle}
          x={x - 2.5}
          y='87'
          width='5'
          height='7'
          className={styles.paper}
          transform={`rotate(${angle} ${x} 104)`}
        />
      ))}
    </g>
  </>
);

const Cassette = ({ song, isPlaying, progress }: ICassetteProps) => (
  <div
    className={`${styles.cassette} ${isPlaying ? styles.playing : ''}`}
    data-mood={song.mood}
  >
    <div key={song.id} className={styles.inserted}>
      <svg viewBox='0 0 320 204' aria-hidden='true'>
        <rect width='320' height='204' rx='13' className={styles.body} />
        <rect
          x='18'
          y='16'
          width='284'
          height='138'
          rx='7'
          className={styles.paper}
        />
        <rect x='18' y='74' width='284' height='60' className={styles.body} />
        <clipPath id='cassette-window'>
          <rect x='64' y='77' width='192' height='54' rx='27' />
        </clipPath>
        <g clipPath='url(#cassette-window)'>
          <rect x='64' y='77' width='192' height='54' className={styles.hole} />
          <Reel x={104} share={1 - progress} />
          <Reel x={216} share={progress} />
        </g>
        <path d='M72 204l10-36h156l10 36z' className={styles.shade} />
        <circle cx='110' cy='190' r='5' className={styles.hole} />
        <circle cx='210' cy='190' r='5' className={styles.hole} />
      </svg>
      <div className={styles.label}>
        <strong>{song.title}</strong>
        <span>{song.artist}</span>
      </div>
    </div>
  </div>
);

export default Cassette;
