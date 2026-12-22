import type { ReactNode } from 'react';
import styles from './Panel.module.scss';

// Opens next to the side bar, or below it on phones
interface IPanelProps {
  children: ReactNode;
  // As tall as its content instead of a fixed height
  fitContent?: boolean;
}

const Panel = ({ children, fitContent }: IPanelProps) => (
  <div className={`${styles.panel} ${fitContent ? styles.fitContent : ''}`}>
    {children}
  </div>
);

export default Panel;
