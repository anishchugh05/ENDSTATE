import { motion } from "framer-motion";
import { Target, Circle, Skull, Clock, Timer } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  moves: number;
  marblesLeft: number;
  sacrificeAvailable: boolean;
  sacrificeUsed: boolean;
  spawnIn: number | null;
  elapsedMs: number;
}

function formatTime(ms: number) {
  const sec = Math.floor(ms / 1000);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}

export function HUDChips({
  moves,
  marblesLeft,
  sacrificeAvailable,
  sacrificeUsed,
  spawnIn,
  elapsedMs,
}: Props) {
  return (
    <div className="flex justify-center gap-2.5 px-4 py-2 flex-wrap">
      <Chip icon={<Target size={14} />} label="Moves" value={moves} />
      <Chip icon={<Circle size={14} />} label="Left" value={marblesLeft} />
      <Chip icon={<Timer size={14} />} label="Time" value={formatTime(elapsedMs)} />
      <Chip
        icon={<Skull size={14} />}
        label="Sacrifice"
        value={sacrificeUsed ? "Used" : sacrificeAvailable ? "Ready" : "—"}
        variant={sacrificeAvailable && !sacrificeUsed ? "accent" : "default"}
      />
      {spawnIn !== null && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
          <Chip
            icon={<Clock size={14} />}
            label="Spawn"
            value={`${spawnIn}`}
            variant="danger"
          />
        </motion.div>
      )}
    </div>
  );
}

function Chip({
  icon,
  label,
  value,
  variant = "default",
}: {
  icon: ReactNode;
  label: string;
  value: string | number;
  variant?: "default" | "accent" | "danger";
}) {
  const colors = {
    default: "bg-secondary text-secondary-foreground",
    accent: "bg-primary/10 text-primary",
    danger: "bg-destructive/15 text-destructive",
  };

  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${colors[variant]}`}
    >
      {icon}
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
