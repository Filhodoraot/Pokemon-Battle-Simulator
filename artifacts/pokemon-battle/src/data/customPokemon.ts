import henriqueSprite from "@assets/image_1776303745519.png";
import henriqueColossusSprite from "@assets/image_1776303750392.png";
import { MOVES } from "./moves";
import type { Pokemon } from "./types";

const allMoveIds = Object.keys(MOVES);
const defaultMoves = ["protect", "shadowball", "xscissor", "swordsdance"]
  .map(id => MOVES[id])
  .filter(Boolean)
  .map(move => ({ ...move, pp: move.maxPp }));

export const CUSTOM_POKEMON: Pokemon[] = [
  {
    id: "henrique",
    name: "Henrique",
    types: ["Normal"],
    baseStats: { hp: 1, attack: 90, defense: 45, specialAttack: 30, specialDefense: 30, speed: 40 },
    moves: defaultMoves,
    availableMoveIds: allMoveIds,
    spriteUrl: henriqueSprite,
    backSpriteUrl: henriqueSprite,
    level: 100,
    nature: "Hardy",
    tier: "Uber",
    pokedexId: 1001,
    description: "Um stickman normal com Aura Farm.",
    item: "none",
    ability: "Aura Farm",
    abilities: ["Aura Farm"],
    teraType: "Normal",
  },
  {
    id: "henrique-colossus",
    name: "Henrique-colossus",
    types: ["Dark", "Normal"],
    baseStats: { hp: 1, attack: 90, defense: 45, specialAttack: 30, specialDefense: 30, speed: 40 },
    moves: defaultMoves,
    availableMoveIds: allMoveIds,
    spriteUrl: henriqueColossusSprite,
    backSpriteUrl: henriqueColossusSprite,
    level: 100,
    nature: "Hardy",
    tier: "Uber",
    pokedexId: 1002,
    description: "Forma colossus com Aura Farm ou Spiny Body.",
    item: "none",
    ability: "Aura Farm",
    abilities: ["Aura Farm", "Spiny Body"],
    teraType: "Dark",
  },
];