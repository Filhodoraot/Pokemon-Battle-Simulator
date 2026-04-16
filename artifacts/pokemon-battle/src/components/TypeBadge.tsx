import type { PokemonType } from "../data/types";

interface TypeBadgeProps {
  type: PokemonType;
  size?: "xs" | "sm" | "md" | "lg";
}

export function TypeBadge({ type, size = "md" }: TypeBadgeProps) {
  const sizeClasses = {
    xs: "text-[8px] px-1 py-0",
    sm: "text-[9px] px-1.5 py-0.5",
    md: "text-[11px] px-2 py-0.5",
    lg: "text-xs px-2.5 py-1",
  };
  return (
    <span
      className={`type-${type} inline-block font-bold uppercase tracking-wider rounded ${sizeClasses[size]}`}
      data-testid={`type-badge-${type}`}
    >
      {type}
    </span>
  );
}
