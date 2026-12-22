import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from 'App';
import { createStore } from 'store/store';
import { vi } from 'vitest';

// A new store reads localStorage again, like reloading the page does
export const openApp = () =>
  render(
    <Provider store={createStore()}>
      <App />
    </Provider>
  );

export const mockAudio = () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue(undefined);
};
