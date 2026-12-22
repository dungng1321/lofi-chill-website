import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import { createStore } from './store/store';

// A new store reads localStorage again, like reloading the page does
export const openApp = () =>
  render(
    <Provider store={createStore()}>
      <App />
    </Provider>
  );

export const mockAudio = () => {
  jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  jest.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue();
};
