import { act, fireEvent, screen, within } from '@testing-library/react';
import { mockAudio, openApp } from '@/test/utils';
import { beforeEach, expect, test } from 'vitest';

beforeEach(() => {
  localStorage.clear();
  mockAudio();
});

test('picking a song from the list plays it and closes the list', () => {
  openApp();
  fireEvent.click(screen.getByRole('button', { name: 'Secrets' }));
  const list = screen.getByRole('list', { name: 'Songs' });
  expect(within(list).getAllByRole('button')).toHaveLength(4);

  fireEvent.click(within(list).getByRole('button', { name: 'Pepper' }));
  expect(screen.queryByRole('list', { name: 'Songs' })).toBeNull();
  expect(screen.getByRole('button', { name: 'Pepper' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
});

test('the progress bar follows the song and can seek', () => {
  const { container } = openApp();
  const audio =
    container.querySelector<HTMLAudioElement>('audio[src*="lofi"]')!;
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
