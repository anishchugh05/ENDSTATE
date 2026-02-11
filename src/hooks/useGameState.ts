import { useState, useCallback, useEffect, useRef } from "react";
import type {
  Difficulty,
  CellState,
  SelectionState,
  DifficultyStatus,
  UIState,
} from "@/types/game";
import { generateBoard, getBoardDimensions } from "@/lib/boardLayouts";
import {
  getValidMoves,
  executeMove,
  hasAnyValidMove,
  removeSacrifice,
  spawnMarbles,
} from "@/lib/gameEngine";

export function useGameState() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [cells, setCells] = useState<CellState[]>([]);
  const [moves, setMoves] = useState(0);
  const [selection, setSelection] = useState<SelectionState>({
    selectedCellId: null,
    validTargets: [],
  });
  const [sacrificeAvailable, setSacrificeAvailable] = useState(true);
  const [sacrificeUsed, setSacrificeUsed] = useState(false);
  const [spawnIn, setSpawnIn] = useState<number | null>(null);
  const [spawnCells, setSpawnCells] = useState<string[]>([]);
  const [uiState, setUIState] = useState<UIState>(() => {
    const seen = localStorage.getItem("endstate_tutorial_done");
    return seen ? { mode: "playing" } : { mode: "tutorial", step: 0 };
  });
  const [statuses, setStatuses] = useState<Record<Difficulty, DifficultyStatus>>(
    { easy: "new", medium: "new", hard: "new" }
  );
  const [shakeBoard, setShakeBoard] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isHardMode = difficulty === "hard";
  const gridSize = getBoardDimensions(difficulty);
  const marblesLeft = cells.filter((c) => c.hasMarble).length;
  const won = marblesLeft === 1;
  const finished =
    cells.length > 0 && !hasAnyValidMove(cells, isHardMode);

  // Calculate score: base points for winning, bonus for speed
  const score = (() => {
    if (!finished) return 0;
    if (!won) return 0; // no points if you didn't reduce to 1
    const timeSec = Math.floor(elapsedMs / 1000);
    const diffMultiplier = difficulty === "hard" ? 3 : difficulty === "medium" ? 2 : 1;
    // Base 1000, minus time penalty (2pts/sec), minus move penalty (10pts/move), multiplied by difficulty
    const raw = Math.max(100, 1000 - timeSec * 2 - moves * 10) * diffMultiplier;
    return Math.round(raw);
  })();

  // Timer tick
  useEffect(() => {
    if (startTime && !finished) {
      timerRef.current = setInterval(() => {
        setElapsedMs(Date.now() - startTime);
      }, 100);
      return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }
    if (finished && timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, [startTime, finished]);

  // Generate board on difficulty change
  useEffect(() => {
    const board = generateBoard(difficulty);
    setCells(board);
    setMoves(0);
    setSelection({ selectedCellId: null, validTargets: [] });
    setSacrificeAvailable(true);
    setSacrificeUsed(false);
    setSpawnIn(null);
    setSpawnCells([]);
    setStartTime(null);
    setElapsedMs(0);
    if (statuses[difficulty] === "new") {
      setStatuses((s) => ({ ...s, [difficulty]: "in_progress" }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [difficulty]);

  // Detect finish — show result briefly, then auto-leaderboard
  useEffect(() => {
    if (finished && uiState.mode === "playing") {
      setUIState({ mode: "finished", canSubmit: true });
      setStatuses((s) => ({ ...s, [difficulty]: "done" }));
      // Auto-transition to leaderboard after 2.5s
      const timeout = setTimeout(() => {
        setUIState({ mode: "leaderboard" });
      }, 2500);
      return () => clearTimeout(timeout);
    }
  }, [finished, uiState.mode, difficulty]);

  const handleCellTap = useCallback(
    (cellId: string) => {
      // Sacrifice select mode
      if (uiState.mode === "sacrifice_select") {
        const cell = cells.find((c) => c.id === cellId);
        if (cell?.hasMarble) {
          const newCells = removeSacrifice(cells, cellId);
          setCells(newCells);
          setSacrificeAvailable(false);
          setSacrificeUsed(true);
          setSpawnIn(3);
          setUIState({ mode: "playing" });
          setSelection({ selectedCellId: null, validTargets: [] });
        }
        return;
      }

      if (uiState.mode !== "playing") return;

      const cell = cells.find((c) => c.id === cellId);
      if (!cell) return;

      // Execute move if tapping valid target
      if (selection.validTargets.includes(cellId) && selection.selectedCellId) {
        const result = executeMove(cells, selection.selectedCellId, cellId);
        if (result.valid && result.newCells) {
          let newCells = result.newCells;
          // Start timer on first move
          if (!startTime) setStartTime(Date.now());
          const newMoves = moves + 1;

          // Handle spawn countdown
          let newSpawnIn = spawnIn !== null ? spawnIn - 1 : null;
          if (newSpawnIn !== null && newSpawnIn <= 0) {
            const spawned = spawnMarbles(newCells, 2);
            newCells = spawned.cells;
            newSpawnIn = null;
            setSpawnCells(spawned.spawnedIds);
            setTimeout(() => setSpawnCells([]), 1200);
          }

          setCells(newCells);
          setMoves(newMoves);
          setSpawnIn(newSpawnIn);
          setSelection({ selectedCellId: null, validTargets: [] });
        }
        return;
      }

      // Select marble
      if (cell.hasMarble) {
        const targets = getValidMoves(cells, cellId, isHardMode);
        if (targets.length === 0) {
          setShakeBoard(true);
          setTimeout(() => setShakeBoard(false), 400);
          return;
        }
        setSelection({ selectedCellId: cellId, validTargets: targets });
        return;
      }

      // Deselect
      setSelection({ selectedCellId: null, validTargets: [] });
    },
    [cells, selection, uiState.mode, moves, spawnIn, isHardMode]
  );

  const enterSacrifice = useCallback(() => {
    if (sacrificeAvailable && uiState.mode === "playing") {
      setUIState({ mode: "sacrifice_select" });
      setSelection({ selectedCellId: null, validTargets: [] });
    }
  }, [sacrificeAvailable, uiState.mode]);

  const cancelSacrifice = useCallback(() => {
    if (uiState.mode === "sacrifice_select") {
      setUIState({ mode: "playing" });
    }
  }, [uiState.mode]);

  const changeDifficulty = useCallback((d: Difficulty) => {
    setDifficulty(d);
    setUIState({ mode: "playing" });
  }, []);

  const completeTutorial = useCallback(() => {
    localStorage.setItem("endstate_tutorial_done", "true");
    setUIState({ mode: "playing" });
  }, []);

  const nextTutorialStep = useCallback(() => {
    if (uiState.mode === "tutorial") {
      if (uiState.step >= 3) {
        completeTutorial();
      } else {
        setUIState({ mode: "tutorial", step: uiState.step + 1 });
      }
    }
  }, [uiState, completeTutorial]);

  const showLeaderboard = useCallback(
    () => setUIState({ mode: "leaderboard" }),
    []
  );
  const showHelp = useCallback(() => setUIState({ mode: "help" }), []);
  const closeOverlay = useCallback(() => setUIState({ mode: "playing" }), []);

  const submitScore = useCallback(() => {
    // TODO: call submitScore API
    setUIState({ mode: "leaderboard" });
  }, []);

  return {
    difficulty,
    cells,
    moves,
    marblesLeft,
    selection,
    uiState,
    sacrificeAvailable,
    sacrificeUsed,
    spawnIn,
    spawnCells,
    statuses,
    gridSize,
    shakeBoard,
    finished,
    won,
    score,
    elapsedMs,
    handleCellTap,
    enterSacrifice,
    cancelSacrifice,
    changeDifficulty,
    nextTutorialStep,
    skipTutorial: completeTutorial,
    showLeaderboard,
    showHelp,
    closeOverlay,
    submitScore,
  };
}
