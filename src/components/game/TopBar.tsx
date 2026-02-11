import { useState, useEffect } from "react";
import { HelpCircle } from "lucide-react";

interface TopBarProps {
  onHelp: () => void;
}

export function TopBar({ onHelp }: TopBarProps) {
  const [resetTime, setResetTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
      tomorrow.setUTCHours(0, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      setResetTime(`${h}h ${m}m`);
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="flex items-center justify-between px-5 py-4">
      <h1 className="text-xl font-bold tracking-tighter text-gradient">
        ENDSTATE
      </h1>
      <span className="text-xs font-medium text-muted-foreground tracking-wide">
        Resets in {resetTime}
      </span>
      <button
        onClick={onHelp}
        className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
      >
        <HelpCircle size={20} />
      </button>
    </header>
  );
}
