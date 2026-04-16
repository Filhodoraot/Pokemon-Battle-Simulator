import { useEffect, useRef } from "react";
import type { BattleLogEntry } from "../data/types";

interface BattleLogProps {
  entries: BattleLogEntry[];
}

const LOG_COLORS: Record<BattleLogEntry["type"], string> = {
  info:      "text-foreground/90",
  damage:    "text-red-400",
  status:    "text-yellow-400",
  heal:      "text-green-400",
  miss:      "text-muted-foreground italic",
  critical:  "text-orange-400 font-bold",
  super:     "text-yellow-300 font-bold",
  not_very:  "text-blue-400",
  immune:    "text-gray-400 italic",
  weather:   "text-cyan-400",
  stat:      "text-purple-400",
};

export function BattleLog({ entries }: BattleLogProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries.length]);

  return (
    <div
      className="h-full overflow-y-auto bg-card/80 rounded-xl border border-border p-3 space-y-0.5"
      data-testid="battle-log"
    >
      {entries.map((entry) => (
        <div
          key={entry.id}
          className={`log-entry text-xs leading-relaxed ${LOG_COLORS[entry.type]}`}
        >
          <span className="text-muted-foreground/40 mr-1">›</span>
          {entry.message}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
