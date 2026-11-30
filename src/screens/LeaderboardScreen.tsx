import { ArrowLeft, Play, Trophy } from 'lucide-react';
import { LeaderboardList } from '../components/leaderboard/LeaderboardList';
import { Button } from '../components/ui/Button';
import { Panel } from '../components/ui/Panel';
import { getLeaderboard, MAX_ENTRIES } from '../services/leaderboardStorage';
import styles from './LeaderboardScreen.module.css';

interface LeaderboardScreenProps {
  highlightedId: string | null;
  onPlay: () => void;
  onBack: () => void;
}

export const LeaderboardScreen = ({ highlightedId, onPlay, onBack }: LeaderboardScreenProps) => {
  const entries = getLeaderboard();

  return (
    <section className={styles.screen} aria-labelledby="leaderboard-title">
      <div className={styles.topBar}>
        <h1 id="leaderboard-title" className={styles.title}>
          <Trophy size={34} className={styles.titleIcon} aria-hidden="true" />
          Mejores puntajes
        </h1>
        <Button variant="secondary" startIcon={<ArrowLeft size={18} />} onClick={onBack}>
          Inicio
        </Button>
      </div>

      <Panel className={styles.panel}>
        <p className={styles.subtitle}>Las {MAX_ENTRIES} mejores partidas jugadas en este navegador.</p>

        {entries.length === 0 ? (
          <div className={styles.empty}>
            <Trophy size={48} aria-hidden="true" />
            <p>Todavía no hay partidas. ¡Jugá la primera y entrá al ranking!</p>
          </div>
        ) : (
          <LeaderboardList entries={entries} highlightedId={highlightedId} />
        )}

        <Button size="lg" startIcon={<Play size={20} />} onClick={onPlay} className={styles.playButton}>
          Jugar
        </Button>
      </Panel>
    </section>
  );
};
