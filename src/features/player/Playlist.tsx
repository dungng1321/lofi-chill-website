import { useEffect, useRef, useState } from 'react';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ISong } from './songs';
import './Playlist.scss';

export interface IPlaylistProps {
  songs: ISong[];
  index: number;
  isPlaying: boolean;
  onSelect: (index: number) => void;
}

// The current song, which opens the list of songs of the mood
const Playlist = ({ songs, index, isPlaying, onSelect }: IPlaylistProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapper.current!.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className='song-name' ref={wrapper}>
      <button
        className='song-name__current'
        title='Show songs'
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className={`sound-bars ${isPlaying ? 'playing' : ''}`}>
          <b></b>
          <b></b>
          <b></b>
        </i>
        <span>{songs[index].name}</span>
        <FontAwesomeIcon icon={isOpen ? faChevronDown : faChevronUp} />
      </button>
      {isOpen && (
        <ul className='playlist' aria-label='Songs'>
          {songs.map((song, i) => (
            <li key={song.src}>
              <button
                aria-current={i === index}
                onClick={() => {
                  onSelect(i);
                  setIsOpen(false);
                }}
              >
                {song.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Playlist;
