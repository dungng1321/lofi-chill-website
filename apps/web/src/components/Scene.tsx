import BackgroundVideo from '@/features/scene/BackgroundVideo';
import useSceneControls from '@/features/scene/useSceneControls';
import useShortcut from '@/hooks/useShortcut';
import Header from './Header';
import SidePanels from './SidePanels';
import styles from './Scene.module.scss';

const Scene = () => {
  const { toggleNight, toggleRain } = useSceneControls();
  useShortcut(['d'], toggleNight);
  useShortcut(['r'], toggleRain);

  return (
    <section className={styles.scene}>
      <div className={styles.window}>
        <BackgroundVideo />
      </div>
      <Header />
      <SidePanels />
    </section>
  );
};

export default Scene;
