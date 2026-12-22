import Link from 'next/link';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faExpand } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AUTHOR, AUTHOR_GITHUB_LINK } from '@/config';
import Tip from './Tip';
import styles from './Header.module.scss';

const toggleFullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
};

const Header = () => (
  <nav className={styles.header}>
    <Link href='/' className={styles.logo} aria-label='Lofi Chill'>
      <img src='/assets/icons/lofi-logo.gif' alt='' />
    </Link>
    <Tip text={`${AUTHOR} on GitHub`} placement='bottom'>
      <a
        target='_blank'
        rel='noreferrer'
        href={AUTHOR_GITHUB_LINK}
        aria-label='GitHub'
        className={styles.button}
      >
        <FontAwesomeIcon icon={faGithub} />
      </a>
    </Tip>
    <Tip text='Full screen' placement='bottom'>
      <button
        onClick={toggleFullscreen}
        className={`${styles.button} ${styles.fullscreen}`}
        aria-label='Full screen'
      >
        <FontAwesomeIcon icon={faExpand} />
      </button>
    </Tip>
  </nav>
);

export default Header;
