import type { ScoreEntry } from '../../services/leaderboardStorage';
import { cx } from '../../utils/classNames';
import styles from './LeaderboardList.module.css';

interface LeaderboardListProps {
  entries: ScoreEntry[];
  highlightedId?: string | null;
}

const PODIUM_CLASSES = [styles.gold, styles.silver, styles.bronze];

const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });

export const LeaderboardList = ({ entries, highlightedId = null }: LeaderboardListProps) => (
  <ol className={styles.list} aria-label="Mejores puntajes">
    {entries.map((entry, index) => {
      const position = index + 1;
      const isHighlighted = entry.id === highlightedId;

      return (
        <li key={entry.id} className={cx(styles.row, isHighlighted && styles.highlighted)}>
          <span className={cx(styles.position, PODIUM_CLASSES[index])}>{position}</span>
          <div className={styles.player}>
            <span className={styles.name}>
              {entry.name}
              {isHighlighted && <span className={styles.youBadge}>Vos</span>}
            </span>
            <span className={styles.details}>
              {entry.words} {entry.words === 1 ? 'palabra' : 'palabras'} · {formatDate(entry.date)}
            </span>
          </div>
          <span className={styles.score}>
            {entry.score}
            <span className={styles.scoreUnit}>pts</span>
          </span>
        </li>
      );
    })}
  </ol>
);
