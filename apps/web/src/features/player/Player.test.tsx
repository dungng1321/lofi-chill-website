import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import {
  currentSong,
  makeSong,
  mockApi,
  mockAudio,
  openApp,
} from '@/test/utils';
import { beforeEach, expect, test, vi } from 'vitest';

beforeEach(() => {
  localStorage.clear();
  mockAudio();
});

const button = (name: string | RegExp) => screen.getByRole('button', { name });
const songs = () =>
  within(screen.getByRole('list', { name: 'Songs' }))
    .getAllByRole('listitem')
    .map((item) => item.querySelector('button span')!.textContent);
const music = (container: HTMLElement) =>
  container.querySelector<HTMLAudioElement>('audio[data-music]')!;
const search = (text: string) =>
  fireEvent.change(screen.getByRole('textbox', { name: /^Search/ }), {
    target: { value: text },
  });

test('the bundled songs play when the API cannot be reached', () => {
  const { container } = openApp();
  expect(songs()).toEqual(['Secrets', 'Hot', 'Pepper', 'Chilly']);

  fireEvent.click(button(/^Pepper/));
  expect(currentSong(container)).toBe('Pepper');
  expect(button('Pause')).toBeInTheDocument();
});

test('the artist is shown, also on the source link', async () => {
  const sourceUrl = 'https://www.jamendo.com/track/1';
  const licenseUrl = 'https://creativecommons.org/licenses/by/3.0/';
  mockApi([makeSong('1', { artist: 'Someone', sourceUrl, licenseUrl })]);
  openApp();
  const page = await screen.findByRole('link', { name: 'Page of Song 1' });
  expect(page).toHaveAttribute('href', sourceUrl);
  expect(screen.getAllByText('Someone')).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'Licence' })).toHaveAttribute(
    'href',
    licenseUrl
  );
});

test('a song keeps playing when the list of the API arrives', async () => {
  mockApi([makeSong('1'), makeSong('2')]);
  const { container } = openApp();
  fireEvent.click(button('Play'));
  await waitFor(() => expect(songs()).toEqual(['Song 1', 'Song 2']));
  expect(currentSong(container)).toBe('Secrets');

  fireEvent.click(button('Next song'));
  expect(currentSong(container)).toBe('Song 1');
});

test('looking at another mood does not interrupt the song', () => {
  const { container } = openApp();
  fireEvent.click(button('Jazzy'));
  expect(currentSong(container)).toBe('The autumn leaves');

  fireEvent.click(button('Play'));
  fireEvent.click(button('Sleep'));
  expect(songs()).toContain('Good Night');
  expect(currentSong(container)).toBe('The autumn leaves');
  fireEvent.click(button('Next song'));
  expect(currentSong(container)).toBe('King Joe');
});

test('searching finds songs of every mood', async () => {
  mockApi([makeSong('1'), makeSong('2', { mood: 'sleep', title: 'Rainy' })]);
  const { container } = openApp();
  search('rain');
  await waitFor(() => expect(songs()).toEqual(['Rainy']));
  fireEvent.click(button(/^Rainy/));
  expect(currentSong(container)).toBe('Rainy');

  fireEvent.click(button('Clear search'));
  expect(songs()).toEqual(['Song 1']);

  search('nothing');
  expect(await screen.findByText(/^No songs found/)).toBeInTheDocument();
  fireEvent.click(button('Sleep'));
  await waitFor(() => expect(songs()).toEqual(['Rainy']));
});

test('searching also works without the API', async () => {
  openApp();
  search('purrple');
  await waitFor(() => expect(songs()).toEqual(['Secrets', 'Chilly']));
});

test('songs that cannot be played are skipped, until none is left', async () => {
  mockApi([makeSong('1'), makeSong('2'), makeSong('3')]);
  const { container } = openApp();
  await waitFor(() => expect(currentSong(container)).toBe('Song 1'));
  fireEvent.click(button('Play'));
  fireEvent.error(music(container));
  expect(currentSong(container)).toBe('Song 2');
  fireEvent.error(music(container));
  expect(currentSong(container)).toBe('Song 3');
  fireEvent.error(music(container));
  expect(button('Play')).toBeInTheDocument();
});

test('the only song of a mood starts again when it ends', async () => {
  mockApi([makeSong('1')]);
  const { container } = openApp();
  await waitFor(() => expect(currentSong(container)).toBe('Song 1'));
  fireEvent.click(button('Play'));
  const audio = music(container);
  audio.currentTime = 60;
  vi.mocked(audio.play).mockClear();
  act(() => {
    fireEvent.ended(audio);
  });
  expect(audio.currentTime).toBe(0);
  expect(audio.play).toHaveBeenCalled();
});

test('the progress bar follows the song and can seek', () => {
  const { container } = openApp();
  const audio = music(container);
  Object.defineProperty(audio, 'duration', { value: 125 });
  audio.currentTime = 65;
  act(() => {
    fireEvent.timeUpdate(audio);
  });
  expect(screen.getByText('1:05')).toBeInTheDocument();
  expect(screen.getByText('2:05')).toBeInTheDocument();

  fireEvent.change(screen.getByRole('slider', { name: 'Song progress' }), {
    target: { value: 30 },
  });
  expect(audio.currentTime).toBe(30);
});
