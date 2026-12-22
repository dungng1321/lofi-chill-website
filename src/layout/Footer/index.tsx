import { useState } from 'react';

import { chill, jazzy, sleep } from '../../data/songData';
import './styles.scss';
import Player from '../../components/Player';
import { ISong } from '../../types/interface';
import { CONSTANTS } from '../../constants/constants';
import { RootState, useAppSelector } from '../../store/store';

const playlists: Record<string, ISong[]> = { chill, jazzy, sleep };

const Footer = () => {
  const data = useAppSelector((state: RootState) => state.mood);

  const { moodMode } = data;
  const songs = playlists[moodMode] || chill;

  // Playlists have different lengths, so an index only makes sense for the
  // mood it was picked in: any other mood starts from its first song
  const [current, setCurrent] = useState({ mood: moodMode, index: 0 });
  const index = current.mood === moodMode ? current.index : 0;

  const skipSong = (step: 1 | -1) => {
    setCurrent({
      mood: moodMode,
      index: (index + step + songs.length) % songs.length,
    });
  };

  return (
    <div className='footer'>
      <div className='song-name'>
        <span>Song name: {songs[index].name}</span>
      </div>
      <div className='controller'>
        <Player song={songs[index]} skipSong={skipSong} />
      </div>
      <div className='author'>
        Made by:
        <a
          href={CONSTANTS.AUTHOR_GITHUB_LINK}
          target='_blank'
          rel='noopener noreferrer'
          className='author-name'
        >
         {CONSTANTS.AUTHOR}
        </a>
      </div>
    </div>
  );
};

export default Footer;
