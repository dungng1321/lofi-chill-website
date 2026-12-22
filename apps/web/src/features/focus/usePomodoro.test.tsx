import { act, renderHook } from '@testing-library/react';
import usePomodoro from './usePomodoro';
import { playChime } from './chime';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

vi.mock('./chime', () => ({
  playChime: vi.fn(),
  unlockChime: vi.fn(),
}));

const MINUTE = 60 * 1000;
const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 0, 15, 10));
});

afterEach(() => vi.useRealTimers());

test('a focus session counts, chimes and starts the break', () => {
  const { result } = renderHook(() => usePomodoro());
  act(() => result.current.start());
  wait(24 * MINUTE);
  expect(result.current).toMatchObject({ phase: 'focus', secondsLeft: 60 });

  wait(MINUTE);
  expect(playChime).toHaveBeenCalledTimes(1);
  expect(result.current).toMatchObject({
    phase: 'break',
    isRunning: true,
    sessions: 1,
  });
});

test('after the break the next session waits to be started', () => {
  const { result } = renderHook(() => usePomodoro());
  act(() => result.current.start());
  wait(25 * MINUTE);
  wait(6 * MINUTE);
  expect(result.current).toMatchObject({
    phase: 'focus',
    isRunning: false,
    secondsLeft: 25 * 60,
    sessions: 1,
  });
});

test('pausing keeps the remaining time', () => {
  const { result } = renderHook(() => usePomodoro());
  act(() => result.current.start());
  wait(10 * MINUTE);
  act(() => result.current.pause());
  wait(30 * MINUTE);
  expect(result.current.secondsLeft).toBe(15 * 60);
  act(() => result.current.start());
  wait(5 * MINUTE);
  expect(result.current.secondsLeft).toBe(10 * 60);
});

test('sessions are remembered for the day only', () => {
  const first = renderHook(() => usePomodoro());
  act(() => first.result.current.start());
  wait(25 * MINUTE);
  first.unmount();
  expect(renderHook(() => usePomodoro()).result.current.sessions).toBe(1);

  vi.setSystemTime(new Date(2026, 0, 16, 10));
  expect(renderHook(() => usePomodoro()).result.current.sessions).toBe(0);
});
