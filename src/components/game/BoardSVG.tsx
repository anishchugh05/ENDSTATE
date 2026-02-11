import { motion, AnimatePresence } from "framer-motion";
import type { CellState, SelectionState } from "@/types/game";

interface Props {
  cells: CellState[];
  selection: SelectionState;
  sacrificeMode: boolean;
  onCellTap: (cellId: string) => void;
  gridSize: { rows: number; cols: number };
  shakeBoard: boolean;
  spawnCells: string[];
}

const SPACING = 48;
const MARBLE_R = 17;
const HOLE_R = 19;

export function BoardSVG({
  cells,
  selection,
  sacrificeMode,
  onCellTap,
  gridSize,
  shakeBoard,
  spawnCells,
}: Props) {
  const pad = SPACING;
  const width = gridSize.cols * SPACING + pad;
  const height = gridSize.rows * SPACING + pad;

  const cx = (col: number) => col * SPACING + pad;
  const cy = (row: number) => row * SPACING + pad;

  return (
    <div className="flex justify-center items-center flex-1 px-4">
      <div className={shakeBoard ? "animate-shake" : ""}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-[380px]"
          style={{ touchAction: "manipulation" }}
        >
          <defs>
            {/* Default marble gradient — pearlescent grey */}
            <radialGradient id="mg-default" cx="38%" cy="30%" r="55%">
              <stop offset="0%" stopColor="hsl(0 0% 92%)" />
              <stop offset="60%" stopColor="hsl(0 0% 68%)" />
              <stop offset="100%" stopColor="hsl(220 10% 35%)" />
            </radialGradient>

            {/* Colored marble gradients */}
            <radialGradient id="mg-00e5ff" cx="38%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#b3f5ff" />
              <stop offset="50%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#006a7a" />
            </radialGradient>
            <radialGradient id="mg-ff4081" cx="38%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#ffc1d6" />
              <stop offset="50%" stopColor="#ff4081" />
              <stop offset="100%" stopColor="#7a1030" />
            </radialGradient>
            <radialGradient id="mg-76ff03" cx="38%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#d4ff9e" />
              <stop offset="50%" stopColor="#76ff03" />
              <stop offset="100%" stopColor="#2e7a00" />
            </radialGradient>
            <radialGradient id="mg-ffab00" cx="38%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#ffe0a0" />
              <stop offset="50%" stopColor="#ffab00" />
              <stop offset="100%" stopColor="#7a5200" />
            </radialGradient>

            {/* Hole gradient */}
            <radialGradient id="hole-grad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="hsl(220 18% 16%)" />
              <stop offset="100%" stopColor="hsl(220 20% 9%)" />
            </radialGradient>

            {/* Shadow filter */}
            <filter id="m-shadow" x="-30%" y="-20%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="3"
                floodColor="hsl(0 0% 0%)"
                floodOpacity="0.5"
              />
            </filter>

            {/* Glow filter */}
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Sacrifice tint */}
          {sacrificeMode && (
            <rect
              x="0"
              y="0"
              width={width}
              height={height}
              fill="hsl(0 72% 55% / 0.06)"
              rx="16"
            />
          )}

          {/* Holes */}
          {cells.map((cell) => {
            const x = cx(cell.col);
            const y = cy(cell.row);
            const isTarget = selection.validTargets.includes(cell.id);
            const isSpawn = spawnCells.includes(cell.id);

            return (
              <g
                key={`h-${cell.id}`}
                onClick={() => onCellTap(cell.id)}
                style={{ cursor: "pointer" }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={HOLE_R}
                  fill="url(#hole-grad)"
                  stroke="hsl(220 12% 22%)"
                  strokeWidth="0.8"
                />
                {/* Valid target glow */}
                {isTarget && (
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={MARBLE_R + 4}
                    fill="none"
                    stroke="hsl(175 80% 48%)"
                    strokeWidth="2"
                    filter="url(#glow)"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: [0.3, 0.9, 0.3],
                      r: [MARBLE_R + 2, MARBLE_R + 6, MARBLE_R + 2],
                    }}
                    transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                  />
                )}
                {/* Spawn ripple */}
                {isSpawn && (
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={MARBLE_R}
                    fill="none"
                    stroke="hsl(175 80% 48%)"
                    strokeWidth="2"
                    initial={{ r: MARBLE_R, opacity: 1 }}
                    animate={{ r: MARBLE_R + 20, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  />
                )}
              </g>
            );
          })}

          {/* Marbles */}
          <AnimatePresence>
            {cells
              .filter((c) => c.hasMarble)
              .map((cell) => {
                const x = cx(cell.col);
                const y = cy(cell.row);
                const isSelected = selection.selectedCellId === cell.id;
                const gradId = cell.color
                  ? `mg-${cell.color.slice(1)}`
                  : "mg-default";

                return (
                  <motion.g
                    key={`m-${cell.id}`}
                    onClick={() => onCellTap(cell.id)}
                    style={{ cursor: "pointer" }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.15, opacity: 0 }}
                    transition={{
                      type: "spring",
                      bounce: 0.35,
                      duration: 0.35,
                    }}
                  >
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={MARBLE_R}
                      fill={`url(#${gradId})`}
                      filter="url(#m-shadow)"
                      animate={{
                        r: isSelected ? MARBLE_R + 1.5 : MARBLE_R,
                      }}
                      transition={{ type: "spring", stiffness: 400 }}
                    />
                    {/* Selection ring */}
                    {isSelected && (
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={MARBLE_R + 5}
                        fill="none"
                        stroke={
                          sacrificeMode
                            ? "hsl(0 72% 55%)"
                            : "hsl(175 80% 48%)"
                        }
                        strokeWidth="2"
                        filter="url(#glow)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 0.9 }}
                      />
                    )}
                  </motion.g>
                );
              })}
          </AnimatePresence>
        </svg>
      </div>
    </div>
  );
}
