import { Link2 } from 'lucide-react';
import { getWordScore } from '../../game/words';
import { Panel } from '../ui/Panel';
import { cx } from '../../utils/classNames';
import styles from './WordChain.module.css';

interface WordChainProps {
  chain: string[];
}

export const WordChain = ({ chain }: WordChainProps) => {
  // La última palabra se muestra primero para tenerla siempre a la vista.
  const newestFirst = chain.map((word, index) => ({ word, position: index + 1 })).reverse();

  return (
    <Panel as="section" className={styles.panel}>
      <header className={styles.header}>
        <h2 className={styles.title}>
          <Link2 size={22} aria-hidden="true" />
          Tu cadena
        </h2>
        <span className={styles.count}>
          {chain.length} {chain.length === 1 ? 'palabra' : 'palabras'}
        </span>
      </header>

      {chain.length === 0 ? (
        <p className={styles.empty}>Todavía no hay palabras. ¡Escribí la primera!</p>
      ) : (
        <ol className={styles.list} aria-label="Palabras de la cadena, de la última a la primera">
          {newestFirst.map(({ word, position }) => {
            const isNewest = position === chain.length;
            const letters = Array.from(word.toLocaleUpperCase('es'));

            return (
              <li key={word} className={cx(styles.item, isNewest && styles.newest)}>
                <span className={styles.position}>{position}</span>
                <span className={styles.word}>
                  {letters.map((letter, index) => {
                    const linksWithPrevious = position > 1 && index === 0;
                    const isNextLetter = isNewest && index === letters.length - 1;
                    return (
                      <span
                        key={index}
                        className={cx(linksWithPrevious && styles.linkLetter, isNextLetter && styles.nextLetter)}
                      >
                        {letter}
                      </span>
                    );
                  })}
                </span>
                <span className={styles.points}>+{getWordScore(word)}</span>
              </li>
            );
          })}
        </ol>
      )}
    </Panel>
  );
};
