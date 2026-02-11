import { motion } from "framer-motion";
import { Trophy, Star, Skull, Clock, Zap } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  moves: number;
  marblesLeft: number;
  sacrificeUsed: boolean;
  won: boolean;
  score: number;
  elapsedMs: number;
  onSubmit: () => void;
  onClose: () => void;
}

function formatTime(ms: number) {
  const sec = Math.floor(ms / 1000);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function ResultOverlay({
  moves,
  marblesLeft,
  sacrificeUsed,
  won,
  score,
  elapsedMs,
  onSubmit,
  onClose,
}: Props) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-background/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-panel p-8 w-full max-w-md rounded-b-none space-y-6"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", bounce: 0.12, duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">
            {won ? "You Win! 🏆" : "Game Over"}
          </h2>
          <p className="text-muted-foreground mt-1">
            {won
              ? "Perfect — 1 marble remaining!"
              : `${marblesLeft} marbles left. Reduce to 1 to win!`}
          </p>
        </div>

        <div className="flex justify-center gap-6 flex-wrap">
          <Stat icon={<Trophy size={22} />} label="Moves" value={moves} />
          <Stat icon={<Clock size={22} />} label="Time" value={formatTime(elapsedMs)} />
          <Stat icon={<Star size={22} />} label="Left" value={marblesLeft} />
          {won && (
            <Stat icon={<Zap size={22} />} label="Score" value={score} accent />
          )}
          {sacrificeUsed && (
            <Stat icon={<Skull size={22} />} label="Sacrifice" value="Used" />
          )}
        </div>

        {won ? (
          <button
            onClick={onSubmit}
            className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold glow-accent hover:opacity-90 transition-opacity"
          >
            View Leaderboard
          </button>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            Leaderboard opens shortly…
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

function Stat({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: string | number;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className={accent ? "text-primary" : "text-primary"}>{icon}</div>
      <span className={`text-2xl font-bold ${accent ? "text-gradient" : "text-foreground"}`}>
        {value}
      </span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
