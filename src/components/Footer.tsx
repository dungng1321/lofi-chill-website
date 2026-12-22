import { useState } from 'react';
import { AUTHOR, AUTHOR_GITHUB_LINK } from '@/config';
import Player from '@/features/player/Player';
import { playlists } from '@/features/player/songs';
import { useAppSelector } from '@/store/store';
import './Footer.scss';

const Footer = () => {
  const { mood } = useAppSelector((state) => state.mood);
  const songs = playlists[mood];

  // Playlists have different lengths, so an index only makes sense for the
  // mood it was picked in: any other mood starts from its first song
  const [current, setCurrent] = useState({ mood, index: 0 });
  const index = current.mood === mood ? current.index : 0;

  const selectSong = (newIndex: number) => {
    setCurrent({ mood, index: newIndex });
  };

  const skipSong = (step: 1 | -1) => {
    selectSong((index + step + songs.length) % songs.length);
  };

  return (
    <div className='footer'>
      <Player
        songs={songs}
        index={index}
        selectSong={selectSong}
        skipSong={skipSong}
      />
      <div className='author'>
        Made by:
        <a
          href={AUTHOR_GITHUB_LINK}
          target='_blank'
          rel='noopener noreferrer'
          className='author-name'
        >
          {AUTHOR}
        </a>
      </div>
    </div>
  );
};

export default Footer;
