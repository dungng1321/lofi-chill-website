import type { Mood, Song } from './index.ts';

const song = (
  id: number,
  mood: Mood,
  file: string,
  duration: number,
  title: string,
  artist: string | null = null
): Song => ({
  // Not an id of the database, where the same song may have another one
  id: `bundled-${id}`,
  title,
  artist,
  mood,
  src: `/assets/lofi/${file}.mp3`,
  duration,
  sourceUrl: null,
  licenseUrl: null,
});

/** The songs shipped with the web app, for when the API cannot be reached.
 * Artists come from the tags of the files: some have none. */
export const bundledSongs: Song[] = [
  song(1, 'chill', 'chill1', 168, 'Secrets', 'Purrple Cat'),
  song(2, 'chill', 'chill2', 109, 'Hot'),
  song(3, 'chill', 'chill3', 124, 'Pepper'),
  song(4, 'chill', 'chill4', 141, 'Chilly', 'Purrple Cat'),
  song(5, 'jazzy', 'jazz1', 133, 'The autumn leaves', 'SENSHO'),
  song(6, 'jazzy', 'jazz2', 111, 'King Joe', 'SENSHO'),
  song(7, 'jazzy', 'jazz3', 158, 'Saxophone'),
  song(8, 'sleep', 'sleepy1', 130, 'Sleep Sleep Sleep'),
  song(9, 'sleep', 'sleepy2', 196, 'Good Night'),
  song(10, 'sleep', 'sleepy3', 128, 'Count the sheep', 'Jacob Nicou'),
  song(11, 'sleep', 'sleepy4', 133, 'Dreamee', 'Flow State'),
];
