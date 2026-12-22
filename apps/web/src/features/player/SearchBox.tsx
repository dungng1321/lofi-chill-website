import { useRef } from 'react';
import { faMagnifyingGlass, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './Library.module.scss';

interface ISearchBoxProps {
  text: string;
  onChange: (text: string) => void;
}

const SearchBox = ({ text, onChange }: ISearchBoxProps) => {
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className={styles.search}>
      <FontAwesomeIcon icon={faMagnifyingGlass} />
      <input
        ref={input}
        aria-label='Search songs or artists'
        placeholder='Search songs or artists'
        autoComplete='off'
        enterKeyHint='search'
        maxLength={100}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onChange('');
          // Puts away the keyboard of a phone, to show the results
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
      />
      {text && (
        <button
          aria-label='Clear search'
          onClick={() => {
            onChange('');
            input.current!.focus();
          }}
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      )}
    </div>
  );
};

export default SearchBox;
