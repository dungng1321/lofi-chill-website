import { fireEvent, render } from '@testing-library/react';
import type { Song } from '@lofi/db';
import { vi } from 'vitest';
import App from '@/components/App';

// Every App creates a store from localStorage, like reloading the page does
export const openApp = () => render(<App />);

export const mockAudio = () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue(undefined);
};

// The background on screen, once its video has loaded
export const background = (container: HTMLElement) => {
  container
    .querySelectorAll('video')
    .forEach((video) => fireEvent.canPlay(video));
  return container
    .querySelector('video[data-visible="true"]')!
    .getAttribute('src');
};

/** Title on the cassette */
export const currentSong = (container: HTMLElement) =>
  container.querySelector('main strong')!.textContent;

export const makeSong = (id: string, values: Partial<Song> = {}): Song => ({
  id,
  title: `Song ${id}`,
  artist: null,
  mood: 'chill',
  src: `/audio/${id}.mp3`,
  duration: 60,
  sourceUrl: null,
  licenseUrl: null,
  ...values,
});

/** Answers the GraphQL queries of the app from a list of songs */
export const mockApi = (songs: Song[]) =>
  vi.stubGlobal(
    'fetch',
    vi.fn(async (_url: string, { body }: { body: string }) => {
      const { variables } = JSON.parse(body);
      const typed = songs.map((song) => ({ __typename: 'Song', ...song }));
      const data = variables.mood
        ? { songsByMood: typed.filter(({ mood }) => mood === variables.mood) }
        : {
            searchSongs: typed.filter(({ title }) =>
              title.toLowerCase().includes(variables.text.toLowerCase())
            ),
          };
      return new Response(JSON.stringify({ data }), {
        headers: { 'content-type': 'application/json' },
      });
    })
  );
