import { fireEvent, screen } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';
import { background, mockAudio, openApp } from '@/test/utils';

beforeEach(() => {
  localStorage.clear();
  mockAudio();
});

test('the camping scene replaces the room, is always night and is remembered', () => {
  const first = openApp();
  fireEvent.click(screen.getByRole('button', { name: 'Mood' }));
  fireEvent.click(screen.getByRole('button', { name: 'Camping' }));
  first.unmount();

  const { container } = openApp();
  expect(background(container)).toContain('truckCampBackground');
  const nightMode = screen.getByRole('switch', { name: 'Night mode' });
  expect(nightMode).toBeChecked();
  expect(nightMode).toBeDisabled();
  fireEvent.keyDown(document.body, { key: 'd' });

  fireEvent.click(screen.getByRole('button', { name: 'Mood' }));
  fireEvent.click(screen.getByRole('button', { name: 'Room' }));
  expect(background(container)).toContain('Day-sunny');
});

test('the old background stays until the new one has loaded', () => {
  const { container } = openApp();
  expect(background(container)).toContain('Day-sunny');

  fireEvent.click(screen.getByRole('switch', { name: 'Night mode' }));
  const visible = container.querySelector('video[data-visible="true"]');
  expect(visible).toHaveAttribute('src', '/assets/video/Day-sunny.mp4');
  expect(background(container)).toContain('Night-clear');
});
