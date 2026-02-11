import { motion } from "framer-motion";
import { X, Trophy } from "lucide-react";
import { useState } from "react";
import type { Difficulty } from "@/types/game";

interface Props {
  onClose: () => void;
}

const difficulties: Difficulty[] = ["easy", "medium", "hard"];

export function LeaderboardSheet({ onClose }: Props) {
  const [tab, setTab] = useState<Difficulty>("easy");

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-background/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-panel w-full max-w-md rounded-b-none max-h-[70vh] flex flex-col"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", bounce: 0.12, duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-bold">Leaderboard</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-3">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setTab(d)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab === d
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        {/* Empty state — populated by backend */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Trophy size={36} className="mb-4 opacity-30" />
            <p className="text-sm font-medium">No scores yet today</p>
            <p className="text-xs mt-1.5 opacity-70">
              Be the first to submit!
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
