import { useState, useRef, useEffect } from 'react';
import styles from './Player.module.scss';
import { useAppSelector } from '@/store/store';
import Tip from '@/components/Tip';
import useShortcut from '@/hooks/useShortcut';
import { ISong } from './songs';
import Playlist from './Playlist';
import SongProgress from './SongProgress';

export interface IPlayerProps {
  songs: ISong[];
  index: number;
  selectSong: (index: number) => void;
  skipSong: (step: 1 | -1) => void;
}

const Player = ({ songs, index, selectSong, skipSong }: IPlayerProps) => {
  const song = songs[index];
  const { volume } = useAppSelector((state) => state.volume);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioRef.current!.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current!;
    if (isPlaying) {
      audio.play().catch((error) => {
        // Skipping quickly aborts the previous play(), which is fine
        if (error.name !== 'AbortError') setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, song.src]);

  useShortcut([' ', 'k'], () => setIsPlaying(!isPlaying));
  useShortcut(['n'], () => skipSong(1));
  useShortcut(['p'], () => skipSong(-1));

  // Lock screen, notification and headset controls
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.name,
      artist: 'Lofi Chill',
      artwork: [{ src: '/logo512.png', sizes: '512x512', type: 'image/png' }],
    });
  }, [song.name]);

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const { mediaSession } = navigator;
    mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    mediaSession.setActionHandler('play', () => setIsPlaying(true));
    mediaSession.setActionHandler('pause', () => setIsPlaying(false));
    mediaSession.setActionHandler('previoustrack', () => skipSong(-1));
    mediaSession.setActionHandler('nexttrack', () => skipSong(1));
  }, [isPlaying, skipSong]);

  return (
    <>
      <SongProgress audioRef={audioRef} />
      <Playlist
        songs={songs}
        index={index}
        isPlaying={isPlaying}
        onSelect={(i) => {
          selectSong(i);
          setIsPlaying(true);
        }}
      />
      <div>
        <audio
          src={song.src}
          ref={audioRef}
          onEnded={() => skipSong(1)}
        ></audio>
        <div className={styles.controls}>
          <Tip text='Previous song' shortcut='P'>
            <button
              className={styles.skipBtn}
              aria-label='Previous song'
              onClick={() => skipSong(-1)}
            >
              <img src='/assets/icons/prev.svg' alt='' />
            </button>
          </Tip>
          <Tip text={isPlaying ? 'Pause' : 'Play'} shortcut='Space'>
            <button
              className={styles.playBtn}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <img src='/assets/icons/pause.svg' alt='' />
              ) : (
                <img src='/assets/icons/play.svg' alt='' />
              )}
            </button>
          </Tip>
          <Tip text='Next song' shortcut='N'>
            <button
              className={styles.skipBtn}
              aria-label='Next song'
              onClick={() => skipSong(1)}
            >
              <img src='/assets/icons/next.svg' alt='' />
            </button>
          </Tip>
        </div>
      </div>
    </>
  );
};

export default Player;
