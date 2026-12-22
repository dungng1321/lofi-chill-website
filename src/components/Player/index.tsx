import { useState, useRef, useEffect } from "react";
import "./styles.scss";
import { RootState, useAppSelector } from "../../store/store";
import { ISong } from "../../types/interface";

export interface IPlayerProps {
  song: ISong;
  skipSong: (step: 1 | -1) => void;
}

const Player = ({ song, skipSong }: IPlayerProps) => {
  const { volumeValue } = useAppSelector((state: RootState) => state.volume);

  const audioElement = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioElement.current!.volume = volumeValue / 100;
  }, [volumeValue]);

  useEffect(() => {
    const audio = audioElement.current!;
    if (isPlaying) {
      audio.play().catch((error) => {
        // Skipping quickly aborts the previous play(), which is fine
        if (error.name !== "AbortError") setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, song.src]);

  return (
    <div className='music-player'>
      <audio
        src={song.src}
        ref={audioElement}
        onEnded={() => skipSong(1)}
      ></audio>
      <div className='music-player--controls'>
        <button
          className='skip-btn'
          aria-label='Previous song'
          onClick={() => skipSong(-1)}
        >
          <img src='/assets/icons/prev.svg' alt='' />
        </button>
        <button
          className='play-btn'
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? (
            <img src='/assets/icons/pause.svg' alt='' />
          ) : (
            <img src='/assets/icons/play.svg' alt='' />
          )}
        </button>
        <button
          className='skip-btn'
          aria-label='Next song'
          onClick={() => skipSong(1)}
        >
          <img src='/assets/icons/next.svg' alt='' />
        </button>
      </div>
    </div>
  );
};

export default Player;
