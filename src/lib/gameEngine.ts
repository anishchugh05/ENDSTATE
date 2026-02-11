import type { CellState } from "@/types/game";

export type MoveResult = {
  valid: boolean;
  from?: string;
  over?: string;
  to?: string;
  newCells?: CellState[];
};

export function getValidMoves(
  cells: CellState[],
  fromId: string,
  hardMode: boolean
): string[] {
  const from = cells.find((c) => c.id === fromId);
  if (!from || !from.hasMarble) return [];

  const targets: string[] = [];
  const directions = [
    [0, 2],
    [0, -2],
    [2, 0],
    [-2, 0],
  ];

  for (const [dr, dc] of directions) {
    const midR = from.row + dr / 2;
    const midC = from.col + dc / 2;
    const toR = from.row + dr;
    const toC = from.col + dc;

    const mid = cells.find((c) => c.row === midR && c.col === midC);
    const to = cells.find((c) => c.row === toR && c.col === toC);

    if (mid?.hasMarble && to && !to.hasMarble) {
      if (hardMode && from.color && mid.color && from.color !== mid.color)
        continue;
      targets.push(to.id);
    }
  }

  return targets;
}

export function executeMove(
  cells: CellState[],
  fromId: string,
  toId: string
): MoveResult {
  const from = cells.find((c) => c.id === fromId)!;
  const to = cells.find((c) => c.id === toId)!;
  const midR = (from.row + to.row) / 2;
  const midC = (from.col + to.col) / 2;
  const mid = cells.find((c) => c.row === midR && c.col === midC)!;

  const newCells = cells.map((c) => {
    if (c.id === fromId) return { ...c, hasMarble: false };
    if (c.id === mid.id) return { ...c, hasMarble: false };
    if (c.id === toId) return { ...c, hasMarble: true, color: from.color };
    return { ...c };
  });

  return { valid: true, from: fromId, over: mid.id, to: toId, newCells };
}

export function hasAnyValidMove(
  cells: CellState[],
  hardMode: boolean
): boolean {
  return cells
    .filter((c) => c.hasMarble)
    .some((c) => getValidMoves(cells, c.id, hardMode).length > 0);
}

export function removeSacrifice(
  cells: CellState[],
  cellId: string
): CellState[] {
  return cells.map((c) =>
    c.id === cellId ? { ...c, hasMarble: false } : { ...c }
  );
}

export function spawnMarbles(
  cells: CellState[],
  count: number
): { cells: CellState[]; spawnedIds: string[] } {
  const emptyCells = cells.filter((c) => !c.hasMarble);
  const toSpawn = emptyCells
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
  const spawnedIds = toSpawn.map((c) => c.id);
  const newCells = cells.map((c) =>
    spawnedIds.includes(c.id) ? { ...c, hasMarble: true } : { ...c }
  );
  return { cells: newCells, spawnedIds };
}
