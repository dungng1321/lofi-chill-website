import type { ReactNode } from 'react';
import styles from './Panel.module.scss';

// Opens next to the side bar, or below it on phones
const Panel = ({ children }: { children: ReactNode }) => (
  <div className={styles.panel}>{children}</div>
);

export default Panel;
