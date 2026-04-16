interface HPBarProps {
  current: number;
  max: number;
  showNumbers?: boolean;
  animated?: boolean;
  showPercent?: boolean;
}

export function HPBar({ current, max, showNumbers = false, animated = true, showPercent = true }: HPBarProps) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100));
  const barClass = pct > 50 ? "hp-bar-high" : pct > 20 ? "hp-bar-med" : "hp-bar-low";

  return (
    <div className="w-full" data-testid="hp-bar">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold text-muted-foreground w-3 shrink-0">HP</span>
        <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden border border-border/50">
          <div
            className={`h-full rounded-full ${barClass} ${animated ? "transition-all duration-700 ease-in-out" : ""}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        {showNumbers && (
          <span className="text-xs font-mono text-foreground/70 shrink-0 min-w-[60px] text-right">
            {current}/{max}
          </span>
        )}
        {showPercent && (
          <span className="text-xs font-mono text-foreground/70 shrink-0 min-w-[42px] text-right">
            {Math.round(pct)}%
          </span>
        )}
      </div>
    </div>
  );
}
