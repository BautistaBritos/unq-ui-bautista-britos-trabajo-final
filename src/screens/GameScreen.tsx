import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Feedback, type FeedbackTone } from '../components/game/Feedback';
import { GameOver } from '../components/game/GameOver';
import { HudCard } from '../components/game/HudCard';
import { NextLetter } from '../components/game/NextLetter';
import { Timer } from '../components/game/Timer';
import { WordChain } from '../components/game/WordChain';
import { WordForm } from '../components/game/WordForm';
import { Button } from '../components/ui/Button';
import { Panel } from '../components/ui/Panel';
import { getChainScore } from '../game/words';
import { useGame } from '../hooks/useGame';
import { saveScore, type SavedScore } from '../services/leaderboardStorage';
import styles from './GameScreen.module.css';

interface GameScreenProps {
  playerName: string;
  onExit: () => void;
  onShowLeaderboard: (highlightedId: string | null) => void;
}

export const GameScreen = ({ playerName, onExit, onShowLeaderboard }: GameScreenProps) => {
  const [savedScore, setSavedScore] = useState<SavedScore | null>(null);

  const handleFinish = (finalChain: string[]) => {
    setSavedScore(saveScore(playerName, getChainScore(finalChain), finalChain.length));
  };

  const { status, chain, score, nextLetter, timeLeft, isValidating, error, submitWord, clearError, restart } =
    useGame(handleFinish);

  const handleRestart = () => {
    setSavedScore(null);
    restart();
  };

  if (status === 'finished') {
    return (
      <section className={styles.screen} aria-labelledby="game-over-title">
        <GameOver
          playerName={playerName}
          chain={chain}
          score={score}
          rank={savedScore ? savedScore.rank : undefined}
          onRestart={handleRestart}
          onShowLeaderboard={() => onShowLeaderboard(savedScore?.entry.id ?? null)}
          onExit={onExit}
        />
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
