export type PokemonType =
  | "Normal"
  | "Fire"
  | "Water"
  | "Electric"
  | "Grass"
  | "Ice"
  | "Fighting"
  | "Poison"
  | "Ground"
  | "Flying"
  | "Psychic"
  | "Bug"
  | "Rock"
  | "Ghost"
  | "Dragon"
  | "Dark"
  | "Steel"
  | "Fairy";

export type MoveCategory = "Physical" | "Special" | "Status";

export interface Move {
  id: string;
  name: string;
  type: PokemonType;
  category: MoveCategory;
  power: number | null;
  accuracy: number | null;
  pp: number;
  maxPp: number;
  description: string;
  effect?: StatusEffect;
  effectChance?: number;
  priority?: number;
  selfEffect?: StatusEffect;
  selfEffectChance?: number;
  statChanges?: StatChange[];
  selfStatChanges?: StatChange[];
  healPercent?: number;
  recoilPercent?: number;
  alwaysCrits?: boolean;
  highCritRatio?: boolean;
  multiHit?: [number, number];
}

export type StatusCondition = "burn" | "paralysis" | "poison" | "badly_poisoned" | "sleep" | "freeze" | "faint" | null;

export type StatusEffect = StatusCondition;

export type StatName = "attack" | "defense" | "specialAttack" | "specialDefense" | "speed" | "accuracy" | "evasion";

export interface StatChange {
  stat: StatName;
  stages: number;
}

export interface Stats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface IVs {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface EVs {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export const PERFECT_IVS: IVs = { hp: 31, attack: 31, defense: 31, specialAttack: 31, specialDefense: 31, speed: 31 };
export const ZERO_EVS: EVs = { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 };

export type Tier = "Uber" | "OU" | "UU";

export interface Pokemon {
  id: string;
  name: string;
  types: [PokemonType] | [PokemonType, PokemonType];
  baseStats: Stats;
  moves: Move[];
  availableMoveIds?: string[];
  spriteUrl?: string;
  backSpriteUrl?: string;
  level: number;
  nature?: string;
  tier: Tier;
  pokedexId: number;
  description?: string;
  ivs?: IVs;
  evs?: EVs;
  item?: string;
  ability?: string;
  abilities?: string[];
  nickname?: string;
  teraType?: PokemonType;
}

export interface BattlePokemon extends Pokemon {
  currentHp: number;
  maxHp: number;
  currentStats: Stats;
  statStages: Record<StatName, number>;
  status: StatusCondition;
  badlyPoisonedTurns: number;
  sleepTurns: number;
  isActive: boolean;
  currentMoves: Move[];
  heldItem?: string;
  originalTypes: [PokemonType] | [PokemonType, PokemonType];
  teraType: PokemonType;
  terastallized: boolean;
  auraFarmLockTurns?: number;
  auraFarmSource?: string;
}

export interface BattleState {
  playerPokemon: BattlePokemon;
  opponentPokemon: BattlePokemon;
  turn: number;
  log: BattleLogEntry[];
  phase: BattlePhase;
  winner: "player" | "opponent" | null;
  weather: Weather;
  weatherTurns: number;
  playerTeraUsed: boolean;
  opponentTeraUsed: boolean;
}

export type BattlePhase =
  | "select_action"
  | "select_move"
  | "animating"
  | "game_over";

export type Weather = "none" | "sun" | "rain" | "sandstorm" | "hail";

export interface BattleLogEntry {
  id: number;
  message: string;
  type: "info" | "damage" | "status" | "heal" | "miss" | "critical" | "super" | "not_very" | "immune" | "weather" | "stat";
}

export interface TypeChart {
  [attackingType: string]: {
    [defendingType: string]: number;
  };
}
