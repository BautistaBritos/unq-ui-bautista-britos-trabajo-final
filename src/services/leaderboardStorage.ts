export interface ScoreEntry {
  id: string;
  name: string;
  score: number;
  words: number;
  date: string;
}

export interface SavedScore {
  entry: ScoreEntry;
  /** Puesto en el ranking, o null si no entró en el top. */
  rank: number | null;
}

export const MAX_ENTRIES = 10;

const LEADERBOARD_KEY = 'palabras-encadenadas:leaderboard';
const PLAYER_NAME_KEY = 'palabras-encadenadas:player-name';

const isScoreEntry = (value: unknown): value is ScoreEntry =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  typeof value.id === 'string' &&
  'name' in value &&
  typeof value.name === 'string' &&
  'score' in value &&
  typeof value.score === 'number' &&
  'words' in value &&
  typeof value.words === 'number' &&
  'date' in value &&
  typeof value.date === 'string';

// Más puntos primero; si empatan, más palabras; si siguen empatados, el que llegó antes.
const compareEntries = (a: ScoreEntry, b: ScoreEntry) =>
  b.score - a.score || b.words - a.words || a.date.localeCompare(b.date);

export const getLeaderboard = (): ScoreEntry[] => {
  try {
    const saved = localStorage.getItem(LEADERBOARD_KEY);
    if (!saved) return [];
    const data: unknown = JSON.parse(saved);
    return Array.isArray(data) ? data.filter(isScoreEntry).sort(compareEntries).slice(0, MAX_ENTRIES) : [];
  } catch {
    return [];
  }
};

export const saveScore = (name: string, score: number, words: number): SavedScore => {
  const entry: ScoreEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    score,
    words,
    date: new Date().toISOString(),
  };
  const leaderboard = [...getLeaderboard(), entry].sort(compareEntries).slice(0, MAX_ENTRIES);

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
  } catch {
    return { entry, rank: null };
  }

  const position = leaderboard.findIndex((saved) => saved.id === entry.id);
  return { entry, rank: position === -1 ? null : position + 1 };
};

export const getPlayerName = (): string => {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) ?? '';
  } catch {
    return '';
  }
};

export const savePlayerName = (name: string) => {
  try {
    localStorage.setItem(PLAYER_NAME_KEY, name);
  } catch {
    // Si no se puede guardar, solo se pierde el nombre sugerido para la próxima partida.
  }
};
