import { useEffect, useRef } from 'react';
import { ArrowLeft, RotateCcw, TimerOff } from 'lucide-react';
import { getLongestWord } from '../../game/words';
import { Button } from '../ui/Button';
import { ChainPreview } from '../ui/ChainPreview';
import { Panel } from '../ui/Panel';
import styles from './GameOver.module.css';

interface GameOverProps {
  chain: string[];
  score: number;
  onRestart: () => void;
  onExit: () => void;
}

export const GameOver = ({ chain, score, onRestart, onExit }: GameOverProps) => {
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
      </div>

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
        <Button variant="secondary" size="lg" startIcon={<ArrowLeft size={20} />} onClick={onExit}>
          Volver al inicio
        </Button>
      </div>
    </Panel>
  );
};
