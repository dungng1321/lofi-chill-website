import { fireEvent, screen } from '@testing-library/react';
import { mockAudio, openApp } from 'test/utils';
import { beforeEach, expect, test } from 'vitest';

const background = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('.videoIn source')).map((source) =>
    source.getAttribute('src')
  );

beforeEach(() => {
  localStorage.clear();
  mockAudio();
});

test('the camping scene replaces the room, is always night and is remembered', () => {
  const first = openApp();
  fireEvent.click(first.container.querySelector('.fa-sliders-h')!);
  fireEvent.click(screen.getByRole('button', { name: 'Camping' }));
  first.unmount();

  const { container } = openApp();
  expect(background(container)).toEqual([
    '/assets/video/truckCampBackground.mp4',
  ]);
  const nightMode = screen.getByRole('checkbox', { name: 'Night mode' });
  expect(nightMode).toBeChecked();
  expect(nightMode).toBeDisabled();
  fireEvent.keyDown(document.body, { key: 'd' });

  fireEvent.click(container.querySelector('.fa-sliders-h')!);
  fireEvent.click(screen.getByRole('button', { name: 'Room' }));
  expect(background(container)).toEqual(['/assets/video/Day-sunny.mp4']);
});
