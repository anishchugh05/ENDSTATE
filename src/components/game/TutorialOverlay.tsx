import { motion, AnimatePresence } from "framer-motion";

interface Props {
  step: number;
  onNext: () => void;
  onSkip: () => void;
}

const steps = [
  {
    title: "ENDSTATE",
    subtitle: "One goal: reduce the board.",
    description: "Compete for the fewest moves.",
    button: "Start Tutorial",
    showTitle: true,
  },
  {
    title: "Jump & Remove",
    subtitle: "Tap a marble, then tap a glowing hole.",
    description:
      "Your marble jumps over an adjacent marble and removes it. Plan your path carefully.",
    button: "Next",
    showTitle: false,
  },
  {
    title: "Daily Challenge",
    subtitle: "Every jump counts toward your score.",
    description:
      "Daily leaderboard — fewest moves wins. Everyone gets the same boards each day.",
    button: "Next",
    showTitle: false,
  },
  {
    title: "The Sacrifice",
    subtitle: "Once per run, remove any marble instantly…",
    description:
      "…but 2 new marbles will spawn after 3 moves. A powerful gamble — use it wisely.",
    button: "Play Today",
    showTitle: false,
  },
];

export function TutorialOverlay({ step, onNext, onSkip }: Props) {
  const s = steps[step];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/92 backdrop-blur-lg p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          className="glass-panel p-8 max-w-sm w-full text-center space-y-6"
          initial={{ scale: 0.92, y: 16, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: -16, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
        >
          {s.showTitle ? (
            <h1 className="text-5xl font-bold text-gradient tracking-tighter">
              {s.title}
            </h1>
          ) : (
            <h2 className="text-2xl font-bold text-foreground">{s.title}</h2>
          )}

          <p className="text-foreground/80 text-lg leading-relaxed">
            {s.subtitle}
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {s.description}
          </p>

          {/* Step dots */}
          <div className="flex justify-center gap-2 pt-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === step
                    ? "bg-primary scale-125"
                    : i < step
                    ? "bg-primary/40"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={onNext}
              className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base glow-accent hover:opacity-90 transition-opacity"
            >
              {s.button}
            </button>
            {step < 3 && (
              <button
                onClick={onSkip}
                className="text-muted-foreground text-sm hover:text-foreground transition-colors"
              >
                Skip tutorial
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
