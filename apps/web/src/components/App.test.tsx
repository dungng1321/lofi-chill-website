import { act, fireEvent, screen, within } from '@testing-library/react';
import { background, openApp } from '@/test/utils';
import { beforeEach, expect, test, vi } from 'vitest';

const noiseAudio = (container: HTMLElement, file: string) =>
  container.querySelector(`audio[src*="${file}"]`) as HTMLAudioElement;

const setSlider = (name: string, value: number) =>
  fireEvent.change(screen.getByRole('slider', { name }), { target: { value } });

const toggleMoodPanel = (container: HTMLElement) =>
  fireEvent.click(within(container).getByRole('button', { name: 'Mood' }));

let playing: Set<HTMLMediaElement>;

beforeEach(() => {
  localStorage.clear();
  playing = new Set();
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (
    this: HTMLMediaElement
  ) {
    playing.add(this);
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
    this: HTMLMediaElement
  ) {
    playing.delete(this);
  });
});

test('switching to a shorter playlist starts from its first song', () => {
  const { container } = openApp();
  const next = screen.getByRole('button', { name: 'Next song' });
  fireEvent.click(next);
  fireEvent.click(next);
  fireEvent.click(next);
  expect(screen.getByText('Chilly')).toBeInTheDocument();

  toggleMoodPanel(container);
  fireEvent.click(screen.getByText('Jazzy'));
  expect(screen.getByText('The autumn leaves')).toBeInTheDocument();
});

test('the next song plays when a song ends', () => {
  const { container } = openApp();
  fireEvent.click(screen.getByRole('button', { name: 'Play' }));
  const music = noiseAudio(container, 'lofi');
  playing.clear();
  act(() => {
    fireEvent.ended(music);
  });
  expect(screen.getByText('Hot')).toBeInTheDocument();
  expect(playing.has(music)).toBe(true);
});

test('noises keep playing when the Mood panel is closed', () => {
  const { container } = openApp();
  toggleMoodPanel(container);
  setSlider('Wave', 40);
  toggleMoodPanel(container);

  const waves = noiseAudio(container, 'waves');
  expect(playing.has(waves)).toBe(true);
  expect(waves.volume).toBeCloseTo(0.4);
});

test('the rain slider controls the rain sound and background', () => {
  const { container } = openApp();
  toggleMoodPanel(container);

  setSlider('City rain', 60);
  expect(background(container)).toContain('Day-rainny');
  setSlider('City rain', 70);
  expect(background(container)).toContain('Day-rainny');
  expect(noiseAudio(container, 'rain_city').volume).toBeCloseTo(0.7);
  setSlider('City rain', 0);
  expect(background(container)).toContain('Day-sunny');
});

test('settings are remembered after a reload', () => {
  const first = openApp();
  fireEvent.click(screen.getByRole('switch', { name: 'Night mode' }));
  toggleMoodPanel(first.container);
  fireEvent.click(screen.getByText('Sleep'));
  setSlider('Fireplace', 25);
  first.unmount();

  const { container } = openApp();
  expect(screen.getByRole('switch', { name: 'Night mode' })).toBeChecked();
  expect(screen.getByText('Sleep Sleep Sleep')).toBeInTheDocument();
  expect(noiseAudio(container, 'fireplace').volume).toBeCloseTo(0.25);
});

test('corrupted settings fall back to the defaults', () => {
  localStorage.setItem('settings', '{"mood":"rock","volume":900,"noise":7}');
  openApp();
  expect(screen.getByText('Secrets')).toBeInTheDocument();
});

test('mixes can be applied, saved, reused after a reload and deleted', () => {
  const first = openApp();
  toggleMoodPanel(first.container);
  fireEvent.click(screen.getByRole('button', { name: 'Rainy night' }));
  expect(noiseAudio(first.container, 'fireplace').volume).toBeCloseTo(0.4);
  expect(background(first.container)).toContain('rainny');

  setSlider('Fan', 30);
  fireEvent.change(screen.getByRole('textbox', { name: 'Mix name' }), {
    target: { value: 'My mix' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  fireEvent.click(screen.getByRole('button', { name: 'All off' }));
  expect(playing.size).toBe(0);
  first.unmount();

  const { container } = openApp();
  toggleMoodPanel(container);
  fireEvent.click(screen.getByRole('button', { name: 'My mix' }));
  expect(noiseAudio(container, 'fan').volume).toBeCloseTo(0.3);
  expect(noiseAudio(container, 'rain_city').volume).toBeCloseTo(0.5);
  fireEvent.click(screen.getByRole('button', { name: 'Delete mix My mix' }));
  expect(screen.queryByRole('button', { name: 'My mix' })).toBeNull();
});

test('keyboard shortcuts work, except while typing', () => {
  openApp();
  fireEvent.keyDown(document.body, { key: ' ' });
  expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
  fireEvent.keyDown(document.body, { key: 'n' });
  expect(screen.getByText('Hot')).toBeInTheDocument();
  fireEvent.keyDown(document.body, { key: 'd' });
  expect(screen.getByRole('switch', { name: 'Night mode' })).toBeChecked();

  fireEvent.click(screen.getByRole('button', { name: 'Focus Mode' }));
  fireEvent.keyDown(screen.getByPlaceholderText('Enter list'), { key: 'n' });
  expect(screen.getByText('Hot')).toBeInTheDocument();
});

test('a press outside or Escape closes the panel, a press inside does not', () => {
  openApp();
  const button = screen.getByRole('button', { name: 'Focus Mode' });
  const input = () => screen.queryByPlaceholderText('Enter list');

  fireEvent.click(button);
  fireEvent.pointerDown(input()!);
  expect(input()).toBeInTheDocument();
  fireEvent.pointerDown(document.body);
  expect(input()).toBeNull();

  fireEvent.click(button);
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(input()).toBeNull();
});

test('controls explain themselves on hover', async () => {
  openApp();
  fireEvent.mouseOver(screen.getByRole('button', { name: 'Next song' }));
  const tooltip = await screen.findByRole('tooltip');
  expect(tooltip).toHaveTextContent('Next song');
  expect(within(tooltip).getByText('N')).toBeInTheDocument();
});
