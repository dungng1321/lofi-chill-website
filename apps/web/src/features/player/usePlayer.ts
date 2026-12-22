import { useEffect, useRef, useState } from 'react';
import type { Song } from '@lofi/db';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { changeMood } from './moodSlice';
import { useSongs } from './songsApi';
import type { Mood } from '@lofi/db';

/** Plays songs through one <audio> element, which the caller renders */
const usePlayer = () => {
  const dispatch = useAppDispatch();
  const { mood } = useAppSelector((state) => state.mood);
  const { volume } = useAppSelector((state) => state.volume);
  const listed = useSongs(mood);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Set once a song is played or picked. It keeps playing while the visitor
  // looks at other moods, or while the list is loading.
  const [picked, setPicked] = useState<Song | null>(null);
  const song = picked ?? listed[0];
  const queue = useSongs(song.mood);
  // Songs that could not be played, such as one removed from Jamendo
  const broken = useRef(new Set<string>());

  useEffect(() => {
    audioRef.current!.volume = volume / 100;
  }, [volume]);

  const play = (next: Song) => {
    broken.current.clear();
    setPicked(next);
    setIsPlaying(true);
    // The same song again: its source does not change, so start it over here
    if (next.src === song.src) audioRef.current!.currentTime = 0;
  };

  const togglePlay = () => {
    broken.current.clear();
    setPicked(song);
    setIsPlaying(!isPlaying);
  };

  const skip = (step: 1 | -1) => {
    const playable = queue.filter(
      ({ id, src }) => id === song.id || !broken.current.has(src)
    );
    const index = playable.findIndex(({ id }) => id === song.id);
    // The song is not in the list when the list was loaded after it started
    const next =
      index < 0
        ? playable[0]
        : playable[(index + step + playable.length) % playable.length];
    if (!next || next.src === song.src) {
      const audio = audioRef.current!;
      audio.currentTime = 0;
      if (isPlaying) audio.play().catch(() => setIsPlaying(false));
    } else {
      setPicked(next);
    }
  };

  const skipBroken = () => {
    broken.current.add(song.src);
    if (!isPlaying) return;
    if (queue.every(({ src }) => broken.current.has(src))) setIsPlaying(false);
    else skip(1);
  };
  const latestSkipBroken = useRef(skipBroken);
  useEffect(() => {
    latestSkipBroken.current = skipBroken;
  });

  useEffect(() => {
    const audio = audioRef.current!;
    if (!isPlaying) {
      audio.pause();
      return;
    }
    audio.play().catch((error) => {
      if (error.name === 'NotSupportedError') latestSkipBroken.current();
      // Skipping quickly aborts the previous play(), which is fine
      else if (error.name !== 'AbortError') setIsPlaying(false);
    });
  }, [isPlaying, song.src]);

  const showMood = (next: Mood) => {
    dispatch(changeMood(next));
    // Nothing to interrupt: get the first song of the mood ready
    if (!isPlaying) setPicked(null);
  };

  return {
    audioRef,
    audioProps: {
      src: song.src,
      onEnded: () => skip(1),
      onError: skipBroken,
    },
    isPlaying,
    listed,
    mood,
    play,
    setIsPlaying,
    showMood,
    skip,
    song,
    togglePlay,
  };
};

export type Player = ReturnType<typeof usePlayer>;

export default usePlayer;
