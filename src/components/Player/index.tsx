import { useState, useRef, useEffect } from "react";
import "./styles.scss";
import { RootState, useAppSelector } from "../../store/store";
import useShortcut from "../../hooks/useShortcut";
import { ISong } from "../../types/interface";
import Playlist from "../Playlist";
import SongProgress from "../SongProgress";

export interface IPlayerProps {
  songs: ISong[];
  index: number;
  selectSong: (index: number) => void;
  skipSong: (step: 1 | -1) => void;
}

const Player = ({ songs, index, selectSong, skipSong }: IPlayerProps) => {
  const song = songs[index];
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

  useShortcut([" ", "k"], () => setIsPlaying(!isPlaying));
  useShortcut(["n"], () => skipSong(1));
  useShortcut(["p"], () => skipSong(-1));

  // Lock screen, notification and headset controls
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.name,
      artist: "Lofi Chill",
      artwork: [{ src: "/logo512.png", sizes: "512x512", type: "image/png" }],
    });
  }, [song.name]);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const { mediaSession } = navigator;
    mediaSession.playbackState = isPlaying ? "playing" : "paused";
    mediaSession.setActionHandler("play", () => setIsPlaying(true));
    mediaSession.setActionHandler("pause", () => setIsPlaying(false));
    mediaSession.setActionHandler("previoustrack", () => skipSong(-1));
    mediaSession.setActionHandler("nexttrack", () => skipSong(1));
  }, [isPlaying, skipSong]);

  return (
    <>
      <SongProgress audioElement={audioElement} />
      <Playlist
        songs={songs}
        index={index}
        isPlaying={isPlaying}
        onSelect={(i) => {
          selectSong(i);
          setIsPlaying(true);
        }}
      />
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
            title='Previous song (P)'
            onClick={() => skipSong(-1)}
          >
            <img src='/assets/icons/prev.svg' alt='' />
          </button>
          <button
            className='play-btn'
            aria-label={isPlaying ? "Pause" : "Play"}
            title={isPlaying ? "Pause (Space)" : "Play (Space)"}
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
            title='Next song (N)'
            onClick={() => skipSong(1)}
          >
            <img src='/assets/icons/next.svg' alt='' />
          </button>
        </div>
      </div>
    </>
  );
};

export default Player;
