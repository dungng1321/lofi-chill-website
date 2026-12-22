import type { ReactElement } from 'react';
import Tooltip, { TooltipProps } from '@mui/material/Tooltip';
import styles from './Tip.module.scss';

interface ITipProps {
  // Nothing is shown when empty
  text: string;
  shortcut?: string;
  placement?: TooltipProps['placement'];
  children: ReactElement;
}

// Explains a control on hover, keyboard focus or a long touch
const Tip = ({ text, shortcut, placement = 'top', children }: ITipProps) => (
  <Tooltip
    title={
      text && (
        <span className={styles.content}>
          {text}
          {shortcut && <kbd>{shortcut}</kbd>}
        </span>
      )
    }
    placement={placement}
    arrow
    disableInteractive
    enterDelay={400}
    enterNextDelay={150}
    slotProps={{
      popper: { className: styles.popper },
      tooltip: {
        sx: {
          padding: '6px 10px',
          borderRadius: '10px',
          font: 'inherit',
          fontSize: 13,
          backgroundColor: '#2a181c',
          border: '1px solid #7a555b',
        },
      },
      arrow: {
        sx: {
          color: '#2a181c',
          '&::before': { border: '1px solid #7a555b' },
        },
      },
    }}
  >
    {children}
  </Tooltip>
);

export default Tip;
