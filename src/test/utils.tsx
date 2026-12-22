import { fireEvent, render } from '@testing-library/react';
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
