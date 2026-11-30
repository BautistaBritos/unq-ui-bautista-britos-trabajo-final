import { ArrowLeft, RotateCcw } from 'lucide-react';
import { Feedback, type FeedbackTone } from '../components/game/Feedback';
import { HudCard } from '../components/game/HudCard';
import { NextLetter } from '../components/game/NextLetter';
import { Timer } from '../components/game/Timer';
import { WordChain } from '../components/game/WordChain';
import { WordForm } from '../components/game/WordForm';
import { Button } from '../components/ui/Button';
import { Panel } from '../components/ui/Panel';
import { useGame } from '../hooks/useGame';
import styles from './GameScreen.module.css';

interface GameScreenProps {
  onExit: () => void;
}

export const GameScreen = ({ onExit }: GameScreenProps) => {
  const { status, chain, score, nextLetter, timeLeft, isValidating, error, submitWord, clearError, restart } =
    useGame();

  if (status === 'finished') {
    return (
      <section className={styles.screen} aria-labelledby="game-title">
        <Panel className={styles.finished}>
          <h1 id="game-title" className={styles.finishedTitle}>
            ¡Se terminó el tiempo!
          </h1>
          <p>Palabras encadenadas: {chain.length}</p>
          <p>Puntaje final: {score}</p>
          <div className={styles.actions}>
            <Button startIcon={<RotateCcw size={18} />} onClick={restart}>
              Jugar de nuevo
            </Button>
            <Button variant="secondary" startIcon={<ArrowLeft size={18} />} onClick={onExit}>
              Volver al inicio
            </Button>
          </div>
        </Panel>
      </section>
    );
  }

  const isRunning = status === 'playing';
  let feedback: { tone: FeedbackTone; message: string };
  if (isValidating) {
    feedback = { tone: 'loading', message: 'Buscando la palabra en el diccionario...' };
  } else if (error) {
    feedback = { tone: 'error', message: error };
  } else if (nextLetter) {
    feedback = {
      tone: 'info',
      message: `Seguí la cadena con una palabra que empiece con ${nextLetter.toLocaleUpperCase('es')}.`,
    };
  } else {
    feedback = { tone: 'info', message: 'Escribí cualquier palabra para empezar. El reloj arranca con la primera.' };
  }

  return (
    <section className={styles.screen} aria-labelledby="game-title">
      <div className={styles.topBar}>
        <h1 id="game-title" className={styles.title}>
          Partida
        </h1>
        <Button variant="secondary" startIcon={<ArrowLeft size={18} />} onClick={onExit}>
          Salir
        </Button>
      </div>

      <div className={styles.hud}>
        <HudCard label="Tiempo">
          <Timer timeLeft={timeLeft} isRunning={isRunning} />
        </HudCard>
        <HudCard label="Empezá con">
          <NextLetter letter={nextLetter} />
        </HudCard>
        <HudCard label="Puntaje">
          <span key={score} className={styles.score}>
            {score}
          </span>
          <span className={styles.scoreCaption}>puntos</span>
        </HudCard>
      </div>

      <Panel className={styles.play}>
        <WordForm nextLetter={nextLetter} isValidating={isValidating} onSubmit={submitWord} onChange={clearError} />
        <Feedback key={feedback.message} tone={feedback.tone} message={feedback.message} />
      </Panel>

      <WordChain chain={chain} />
    </section>
  );
};
