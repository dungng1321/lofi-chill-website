import { useState } from 'react';
import { Provider } from 'react-redux';
import BackgroundNoise from '@/features/noise/BackgroundNoise';
import BackgroundVideo from '@/features/scene/BackgroundVideo';
import RainButton from '@/features/scene/RainButton';
import { createStore } from '@/store/store';
import Footer from './Footer';
import Header from './Header';
import SidePanels from './SidePanels';

const App = () => {
  const [store] = useState(createStore);

  return (
    <Provider store={store}>
      <BackgroundVideo />
      <BackgroundNoise />
      <Header />
      <RainButton />
      <SidePanels />
      <Footer />
    </Provider>
  );
};

export default App;
