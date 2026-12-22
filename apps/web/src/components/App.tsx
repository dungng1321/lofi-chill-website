import { useState } from 'react';
import { Provider } from 'react-redux';
import { Provider as ApiProvider } from 'urql';
import BackgroundNoise from '@/features/noise/BackgroundNoise';
import { createClient } from '@/features/player/songsApi';
import { createStore } from '@/store/store';
import Music from './Music';
import Scene from './Scene';

const App = () => {
  const [store] = useState(createStore);
  const [client] = useState(createClient);

  return (
    <Provider store={store}>
      <ApiProvider value={client}>
        <BackgroundNoise />
        <Scene />
        <Music />
      </ApiProvider>
    </Provider>
  );
};

export default App;
