import type { Pokemon } from "./types";
import { IMPORTED_POKEMON } from "./importedPokemon";
import { CUSTOM_POKEMON } from "./customPokemon";

export const POKEMON_ROSTER: Pokemon[] = [...CUSTOM_POKEMON, ...IMPORTED_POKEMON];
