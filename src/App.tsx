import { useState } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { GameScreen } from './screens/GameScreen';
import { LeaderboardScreen } from './screens/LeaderboardScreen';
import { StartScreen } from './screens/StartScreen';
import { getPlayerName, savePlayerName } from './services/leaderboardStorage';

type Screen = 'start' | 'game' | 'leaderboard';

export const App = () => {
  const [screen, setScreen] = useState<Screen>('start');
  const [playerName, setPlayerName] = useState(getPlayerName);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const goTo = (nextScreen: Screen) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0 });
  };

  const startGame = (name: string) => {
    setPlayerName(name);
    savePlayerName(name);
    goTo('game');
  };

  const showLeaderboard = (entryId: string | null = null) => {
    setHighlightedId(entryId);
    goTo('leaderboard');
  };

  return (
    <AppLayout>
      {screen === 'start' && (
        <StartScreen playerName={playerName} onStart={startGame} onShowLeaderboard={() => showLeaderboard()} />
      )}
      {screen === 'game' && (
        <GameScreen playerName={playerName} onExit={() => goTo('start')} onShowLeaderboard={showLeaderboard} />
      )}
      {screen === 'leaderboard' && (
        <LeaderboardScreen
          highlightedId={highlightedId}
          onPlay={() => goTo(playerName ? 'game' : 'start')}
          onBack={() => goTo('start')}
        />
      )}
    </AppLayout>
  );
};
