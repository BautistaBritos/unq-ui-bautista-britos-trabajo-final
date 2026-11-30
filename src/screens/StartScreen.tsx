import { Sparkles, Trophy } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ChainPreview } from '../components/ui/ChainPreview';
import { PlayerForm } from '../components/start/PlayerForm';
import { RulesList } from '../components/start/RulesList';
import styles from './StartScreen.module.css';

const EXAMPLE_CHAIN = ['casa', 'árbol', 'luna'];

interface StartScreenProps {
  playerName: string;
  onStart: (playerName: string) => void;
  onShowLeaderboard: () => void;
}

export const StartScreen = ({ playerName, onStart, onShowLeaderboard }: StartScreenProps) => (
  <section className={styles.screen} aria-labelledby="start-title">
    <div className={styles.hero}>
      <span className={styles.badge}>
        <Sparkles size={16} aria-hidden="true" />
        Juego de palabras
      </span>

      <h1 id="start-title" className={styles.title}>
        <span>Palabras</span>
        <span className={styles.titleAccent}>Encadenadas</span>
      </h1>

      <p className={styles.subtitle}>Formá la cadena de palabras más larga antes de que se agote el tiempo.</p>

      <ChainPreview words={EXAMPLE_CHAIN} label="Ejemplo de cadena" />

      <PlayerForm initialName={playerName} onSubmit={onStart} />

      <Button variant="secondary" startIcon={<Trophy size={18} />} onClick={onShowLeaderboard}>
        Ver mejores puntajes
      </Button>
    </div>

    <RulesList />
  </section>
);
