import { useEffect, useRef } from 'react';
import { Home, RotateCcw, TimerOff, Trophy } from 'lucide-react';
import { getLongestWord } from '../../game/words';
import { MAX_ENTRIES } from '../../services/leaderboardStorage';
import { cx } from '../../utils/classNames';
import { Button } from '../ui/Button';
import { ChainPreview } from '../ui/ChainPreview';
import { Panel } from '../ui/Panel';
import styles from './GameOver.module.css';

interface GameOverProps {
  playerName: string;
  chain: string[];
  score: number;
  /** Puesto en el ranking: null si no entró, undefined mientras se guarda. */
  rank: number | null | undefined;
  onRestart: () => void;
  onShowLeaderboard: () => void;
  onExit: () => void;
}

const getRankMessage = (rank: number | null) => {
  if (rank === 1) return '¡Nuevo récord! Quedaste primero en el ranking.';
  if (rank !== null) return `¡Entraste al ranking en el puesto ${rank}!`;
  return `Esta vez no entraste al top ${MAX_ENTRIES}. ¡Probá de nuevo!`;
};

export const GameOver = ({ playerName, chain, score, rank, onRestart, onShowLeaderboard, onExit }: GameOverProps) => {
  const restartButtonRef = useRef<HTMLButtonElement>(null);
  const longestWord = getLongestWord(chain);

  // Deja el foco en "Jugar de nuevo" para poder reiniciar con Enter.
  useEffect(() => {
    restartButtonRef.current?.focus();
  }, []);

  return (
    <Panel className={styles.card}>
      <span className={styles.badge} aria-hidden="true">
        <TimerOff size={38} />
      </span>

      <div className={styles.heading}>
        <p className={styles.kicker}>Fin de la partida</p>
        <h1 id="game-over-title" className={styles.title}>
          ¡Se terminó el tiempo!
        </h1>
        <p className={styles.greeting}>Bien jugado, {playerName}.</p>
      </div>

      {rank !== undefined && (
        <p className={cx(styles.rank, rank !== null && styles.ranked)}>
          <Trophy size={22} aria-hidden="true" />
          {getRankMessage(rank)}
        </p>
      )}

      <dl className={styles.stats}>
        <div className={styles.stat}>
          <dt>Palabras encadenadas</dt>
          <dd className={styles.value}>{chain.length}</dd>
        </div>
        <div className={styles.stat}>
          <dt>Puntaje final</dt>
          <dd className={styles.value}>{score}</dd>
        </div>
        <div className={styles.stat}>
          <dt>Palabra más larga</dt>
          <dd className={styles.longest}>{longestWord?.toLocaleUpperCase('es')}</dd>
        </div>
      </dl>

      <div className={styles.recap}>
        <h2 className={styles.recapTitle}>Tu cadena</h2>
        <ChainPreview words={chain} size="sm" label="Tu cadena" />
      </div>

      <div className={styles.actions}>
        <Button ref={restartButtonRef} size="lg" startIcon={<RotateCcw size={20} />} onClick={onRestart}>
          Jugar de nuevo
        </Button>
        <div className={styles.secondaryActions}>
          <Button variant="secondary" startIcon={<Trophy size={18} />} onClick={onShowLeaderboard}>
            Ver ranking
          </Button>
          <Button variant="secondary" startIcon={<Home size={18} />} onClick={onExit}>
            Inicio
          </Button>
        </div>
      </div>
    </Panel>
  );
};
