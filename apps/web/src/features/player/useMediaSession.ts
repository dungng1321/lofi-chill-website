import { useEffect } from 'react';
import { APP_NAME } from '@/config';
import type { Player } from './usePlayer';

/** Lock screen, notification and headset controls */
const useMediaSession = ({ song, isPlaying, setIsPlaying, skip }: Player) => {
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.artist ?? APP_NAME,
      artwork: [{ src: '/logo512.png', sizes: '512x512', type: 'image/png' }],
    });
  }, [song.title, song.artist]);

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const { mediaSession } = navigator;
    mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    mediaSession.setActionHandler('play', () => setIsPlaying(true));
    mediaSession.setActionHandler('pause', () => setIsPlaying(false));
    mediaSession.setActionHandler('previoustrack', () => skip(-1));
    mediaSession.setActionHandler('nexttrack', () => skip(1));
  }, [isPlaying, setIsPlaying, skip]);
};

export default useMediaSession;
