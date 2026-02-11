import { motion } from "framer-motion";
import type { Difficulty, DifficultyStatus } from "@/types/game";
import { DIFFICULTY_META } from "@/types/game";

interface Props {
  current: Difficulty;
  statuses: Record<Difficulty, DifficultyStatus>;
  onChange: (d: Difficulty) => void;
}

const statusDot: Record<DifficultyStatus, string> = {
  new: "bg-muted-foreground/40",
  in_progress: "bg-primary/60",
  done: "bg-emerald-400",
};

const difficulties: Difficulty[] = ["easy", "medium", "hard"];

export function DifficultyTabs({ current, statuses, onChange }: Props) {
  return (
    <div className="flex justify-center gap-2 px-5 pb-3">
      {difficulties.map((d) => (
        <button
          key={d}
          onClick={() => onChange(d)}
          className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
            current === d
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {current === d && (
            <motion.div
              layoutId="tab-bg"
              className="absolute inset-0 glass-panel glow-accent"
              style={{ borderRadius: 12 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {DIFFICULTY_META[d].name}
            <span
              className={`w-1.5 h-1.5 rounded-full ${statusDot[statuses[d]]}`}
            />
          </span>
        </button>
      ))}
    </div>
  );
}
