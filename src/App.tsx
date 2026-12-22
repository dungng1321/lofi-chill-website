import Footer from 'components/Footer';
import Header from 'components/Header';
import SidePanels from 'components/SidePanels';
import BackgroundNoise from 'features/noise/BackgroundNoise';
import BackgroundVideo from 'features/scene/BackgroundVideo';
import RainButton from 'features/scene/RainButton';

const App = () => (
  <>
    <BackgroundVideo />
    <BackgroundNoise />
    <Header />
    <RainButton />
    <SidePanels />
    <Footer />
  </>
);

export default App;
