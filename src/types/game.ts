export type Difficulty = "easy" | "medium" | "hard";

export type CellState = {
  id: string;
  row: number;
  col: number;
  hasMarble: boolean;
  color?: string;
};

export type RunSummary = {
  board: CellState[];
  moves: number;
  marblesLeft: number;
  sacrificeAvailable: boolean;
  sacrificeUsed: boolean;
  spawnIn: number | null;
  finished: boolean;
  canSubmit: boolean;
};

export type LeaderboardEntry = {
  rank: number;
  username: string;
  moves: number;
  sacrificeUsed: boolean;
  perfectFinish: boolean;
  centerFinish: boolean;
};

export type DifficultyStatus = "new" | "in_progress" | "done";

export type UIState =
  | { mode: "loading" }
  | { mode: "tutorial"; step: number }
  | { mode: "playing" }
  | { mode: "sacrifice_select" }
  | { mode: "finished"; canSubmit: boolean }
  | { mode: "leaderboard" }
  | { mode: "help" };

export type SelectionState = {
  selectedCellId: string | null;
  validTargets: string[];
};

export type DifficultyMeta = {
  name: string;
  badge: string;
};

export const DIFFICULTY_META: Record<Difficulty, DifficultyMeta> = {
  easy: { name: "Easy", badge: "Warm-up" },
  medium: { name: "Medium", badge: "Tricky" },
  hard: { name: "Hard", badge: "Color Rule" },
};
