import type { Move } from "../data/types";
import { TypeBadge } from "./TypeBadge";

interface MoveButtonProps {
  move: Move;
  index: number;
  disabled?: boolean;
  onClick: () => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  Physical: "⚔️",
  Special: "✨",
  Status: "💫",
};

export function MoveButton({ move, index, disabled, onClick }: MoveButtonProps) {
  const ppEmpty = move.pp === 0;
  const ppLow = move.pp <= Math.floor(move.maxPp / 4);

  return (
    <button
      className={`move-btn w-full rounded-xl p-3 text-left border transition-all
        ${ppEmpty
          ? "bg-muted/30 border-border/30 opacity-40 cursor-not-allowed"
          : "bg-muted/60 border-border hover:bg-muted hover:border-border/80 active:scale-95 cursor-pointer"
        }
      `}
      onClick={onClick}
      disabled={disabled || ppEmpty}
      data-testid={`move-button-${index}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-sm">{CATEGORY_ICONS[move.category]}</span>
          <span className="font-semibold text-sm text-foreground truncate">{move.name}</span>
        </div>
        <TypeBadge type={move.type} size="sm" />
      </div>
      <div className="flex items-center justify-between mt-1.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {move.power ? (
            <span>PWR <span className="text-foreground/80 font-mono">{move.power}</span></span>
          ) : (
            <span className="text-foreground/40">—</span>
          )}
          {move.accuracy && (
            <span>ACC <span className="text-foreground/80 font-mono">{move.accuracy}%</span></span>
          )}
        </div>
        <div className={`text-xs font-mono font-bold ${ppLow && !ppEmpty ? "text-destructive" : "text-muted-foreground"}`}>
          PP {move.pp}/{move.maxPp}
        </div>
      </div>
    </button>
  );
}
