import type { CellState } from "@/types/game";

const CROSS_MASK = [
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 0, 0],
];

const DIAMOND_MASK = [
  [0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0],
  [1, 1, 1, 1, 1],
  [0, 1, 1, 1, 0],
  [0, 0, 1, 0, 0],
];

const MARBLE_COLORS = ["#00e5ff", "#ff4081", "#76ff03", "#ffab00"];

function createCells(
  mask: number[][],
  centerEmpty: boolean,
  colored: boolean
): CellState[] {
  const cells: CellState[] = [];
  const rows = mask.length;
  const cols = mask[0].length;
  const centerR = Math.floor(rows / 2);
  const centerC = Math.floor(cols / 2);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mask[r][c]) {
        const isCenter = r === centerR && c === centerC;
        cells.push({
          id: `${r}-${c}`,
          row: r,
          col: c,
          hasMarble: centerEmpty ? !isCenter : true,
          color: colored
            ? MARBLE_COLORS[(r * 3 + c * 7) % MARBLE_COLORS.length]
            : undefined,
        });
      }
    }
  }
  return cells;
}

export function generateBoard(difficulty: "easy" | "medium" | "hard"): CellState[] {
  switch (difficulty) {
    case "easy":
      return createCells(DIAMOND_MASK, true, false);
    case "medium":
      return createCells(CROSS_MASK, true, false);
    case "hard":
      return createCells(CROSS_MASK, true, true);
  }
}

export function getBoardDimensions(difficulty: "easy" | "medium" | "hard") {
  return difficulty === "easy" ? { rows: 5, cols: 5 } : { rows: 7, cols: 7 };
}
