import Link from 'next/link';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faExpand } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AUTHOR_GITHUB_LINK } from '@/config';
import DayNightSwitch from '@/features/scene/DayNightSwitch';
import { toggleDayNight } from '@/features/scene/modeSlice';
import useShortcut from '@/hooks/useShortcut';
import { useAppDispatch, useAppSelector } from '@/store/store';
import styles from './Header.module.scss';

const Header = () => {
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.mode);
  const { scene } = useAppSelector((state) => state.scene);
  // It is always night at the campsite
  const isCamping = scene === 'camping';

  const daynightHandler = () => {
    if (!isCamping) dispatch(toggleDayNight());
  };

  useShortcut(['d'], daynightHandler);

  const fullscreenHandler = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };

  return (
    <nav className={styles.header}>
      <Link href='/' className={styles.logo} aria-label='Lofi Chill'>
        <img src='/assets/icons/lofi-logo.gif' alt='' />
      </Link>
      <div className={styles.menu}>
        <a
          target='_blank'
          rel='noreferrer'
          href={AUTHOR_GITHUB_LINK}
          aria-label='GitHub'
        >
          <FontAwesomeIcon icon={faGithub} />
          <span>GitHub</span>
        </a>
        <DayNightSwitch
          mode={isCamping ? 'night' : mode}
          onChange={daynightHandler}
          disabled={isCamping}
        />

        <button
          onClick={fullscreenHandler}
          className={styles.fullscreen}
          aria-label='Full screen'
        >
          <FontAwesomeIcon icon={faExpand} size='lg' />
        </button>
      </div>
    </nav>
  );
};

export default Header;
