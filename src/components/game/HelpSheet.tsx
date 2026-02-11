import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  onClose: () => void;
}

export function HelpSheet({ onClose }: Props) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-background/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-panel w-full max-w-md rounded-b-none max-h-[75vh] overflow-y-auto"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", bounce: 0.12, duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-bold">How to Play</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm">
          <Section title="Goal">
            Remove as many marbles as possible in as few moves as you can.
          </Section>
          <Section title="How to Move">
            Tap a marble, then tap a highlighted empty hole. Your marble jumps
            over an adjacent marble, removing it from the board.
          </Section>
          <Section title="Sacrifice">
            Once per run, remove any marble instantly — but 2 new marbles will
            spawn after 3 moves. A risky but powerful tool.
          </Section>
          <Section title="Difficulties">
            <span className="text-foreground font-semibold">Easy</span> — Small
            board, no special rules.
            <br />
            <span className="text-foreground font-semibold">Medium</span> —
            Larger board, trickier layout.
            <br />
            <span className="text-foreground font-semibold">Hard</span> —
            Colored marbles. You can only jump over same-color marbles.
          </Section>
          <Section title="Daily Challenge">
            New boards every day. Everyone gets the same puzzles. Compete on the
            global leaderboard for the fewest moves!
          </Section>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="font-semibold text-foreground mb-1.5">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{children}</p>
    </div>
  );
}
