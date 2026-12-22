import { act, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { mockAudio, openApp } from '../../testUtils';

const wait = (ms: number) => act(() => void jest.advanceTimersByTime(ms));

beforeEach(() => {
  localStorage.clear();
  mockAudio();
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 0, 15, 9, 5));
});

afterEach(() => jest.useRealTimers());

test('controls hide when idle and come back on activity', () => {
  openApp();
  wait(10000);
  expect(screen.queryByRole('timer')).toBeNull();

  fireEvent.keyDown(document.body, { key: 'f' });
  wait(4000);
  expect(screen.queryByRole('timer')).toBeNull();
  wait(2000);
  expect(screen.getByRole('timer')).toHaveTextContent('09:05');
  expect(document.body).toHaveClass('focusMode');

  fireEvent.click(screen.getByRole('timer'));
  expect(screen.queryByRole('timer')).toBeNull();
  expect(document.body).not.toHaveClass('focusMode');
});

test('a running Pomodoro is shown instead of the time', () => {
  const { container } = openApp();
  fireEvent.keyDown(document.body, { key: 'f' });
  fireEvent.click(container.querySelector('.fa-book-reader')!);
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  wait(60000);
  expect(screen.getByRole('timer')).toHaveTextContent('24:00');
});
