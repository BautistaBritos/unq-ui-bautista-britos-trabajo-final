import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { cx } from '../../utils/classNames';
import styles from './ChainPreview.module.css';

interface ChainPreviewProps {
  words: string[];
  size?: 'sm' | 'lg';
  label: string;
}

const STAGGER_MS = 150;
const MAX_STAGGERED_WORDS = 10;

export const ChainPreview = ({ words, size = 'lg', label }: ChainPreviewProps) => (
  <ol className={cx(styles.chain, styles[size])} aria-label={`${label}: ${words.join(', ')}`}>
    {words.map((word, wordIndex) => {
      const letters = Array.from(word.toLocaleUpperCase('es'));
      const isFirstWord = wordIndex === 0;
      const isLastWord = wordIndex === words.length - 1;
      const delay = Math.min(wordIndex, MAX_STAGGERED_WORDS) * STAGGER_MS;

      return (
        <li key={word} className={styles.item} style={{ '--delay': `${delay}ms` } as CSSProperties}>
          {!isFirstWord && <ArrowRight className={styles.connector} aria-hidden="true" />}
          <span className={styles.word} aria-hidden="true">
            {letters.map((letter, letterIndex) => {
              const linksWithPrevious = !isFirstWord && letterIndex === 0;
              const linksWithNext = !isLastWord && letterIndex === letters.length - 1;
              return (
                <span key={letterIndex} className={cx((linksWithPrevious || linksWithNext) && styles.link)}>
                  {letter}
                </span>
              );
            })}
          </span>
        </li>
      );
    })}
  </ol>
);
