import { render } from '@testing-library/react';
import { vi } from 'vitest';
import App from '@/components/App';

// Every App creates a store from localStorage, like reloading the page does
export const openApp = () => render(<App />);

export const mockAudio = () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue(undefined);
};
