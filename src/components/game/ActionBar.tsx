import { Skull, Trophy, Send, X } from "lucide-react";
import type { UIState } from "@/types/game";

interface Props {
  uiState: UIState;
  sacrificeAvailable: boolean;
  onSacrifice: () => void;
  onCancelSacrifice: () => void;
  onLeaderboard: () => void;
  onSubmit: () => void;
}

export function ActionBar({
  uiState,
  sacrificeAvailable,
  onSacrifice,
  onCancelSacrifice,
  onLeaderboard,
  onSubmit,
}: Props) {
  const isSacrifice = uiState.mode === "sacrifice_select";
  const isFinished = uiState.mode === "finished";

  return (
    <div className="flex justify-center gap-3 px-5 py-4 pb-8">
      {isSacrifice ? (
        <>
          <p className="text-sm text-destructive font-medium self-center mr-2">
            Tap a marble to sacrifice
          </p>
          <button
            onClick={onCancelSacrifice}
            className="p-3 rounded-xl bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
          >
            <X size={20} />
          </button>
        </>
      ) : isFinished ? (
        <>
          <button
            onClick={onSubmit}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold glow-accent hover:opacity-90 transition-opacity"
          >
            <Send size={18} /> Submit Score
          </button>
          <button
            onClick={onLeaderboard}
            className="p-3 rounded-xl bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
          >
            <Trophy size={20} />
          </button>
        </>
      ) : (
        <>
          <button
            onClick={onSacrifice}
            disabled={!sacrificeAvailable}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-destructive/15 text-destructive font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-destructive/25 transition-colors"
          >
            <Skull size={18} /> Sacrifice
          </button>
          <button
            onClick={onLeaderboard}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary text-secondary-foreground font-medium hover:bg-muted transition-colors"
          >
            <Trophy size={18} /> Leaderboard
          </button>
        </>
      )}
    </div>
  );
}
