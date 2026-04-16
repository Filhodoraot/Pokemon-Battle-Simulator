import type { Pokemon, Tier } from "./types";

export type BattleFormat = "Uber" | "OU" | "UU";

export const BATTLE_FORMATS: BattleFormat[] = ["Uber", "OU", "UU"];

export const FORMAT_LABELS: Record<BattleFormat, string> = {
  Uber: "Ubers",
  OU: "OverUsed",
  UU: "UU",
};

export const TIER_COLORS: Record<Tier, string> = {
  Uber: "#f87171",
  OU: "#fb923c",
  UU: "#facc15",
};

const FORMAT_ALLOWED_TIERS: Record<BattleFormat, Tier[]> = {
  Uber: ["Uber", "OU", "UU"],
  OU: ["OU", "UU"],
  UU: ["UU"],
};

export function isPokemonAllowedInFormat(pokemon: Pokemon, format: BattleFormat): boolean {
  return FORMAT_ALLOWED_TIERS[format].includes(pokemon.tier);
}

export function getPokemonForFormat(format: BattleFormat, roster: Pokemon[]): Pokemon[] {
  return roster.filter((pokemon) => isPokemonAllowedInFormat(pokemon, format));
}