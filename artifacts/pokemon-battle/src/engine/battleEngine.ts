import type {
  BattlePokemon,
  BattleState,
  Move,
  StatusCondition,
  StatName,
  BattleLogEntry,
  Pokemon,
  Stats,
  Weather,
} from "../data/types";
import { getTypeEffectiveness, getEffectivenessLabel } from "../data/typeChart";
import { getNatureMultiplier } from "../data/natures";

let logIdCounter = 0;

function makeLog(
  message: string,
  type: BattleLogEntry["type"] = "info"
): BattleLogEntry {
  return { id: logIdCounter++, message, type };
}

export function calculateStat(
  base: number,
  level: number,
  isHp: boolean,
  iv: number = 31,
  ev: number = 0,
  natureMult: number = 1
): number {
  const evContrib = Math.floor(ev / 4);
  if (isHp) {
    return Math.floor(((2 * base + iv + evContrib) * level / 100) + level + 10);
  }
  return Math.floor(Math.floor(((2 * base + iv + evContrib) * level / 100) + 5) * natureMult);
}

export function createBattlePokemon(pokemon: Pokemon): BattlePokemon {
  const level = pokemon.level;
  const ivs = pokemon.ivs ?? { hp: 31, attack: 31, defense: 31, specialAttack: 31, specialDefense: 31, speed: 31 };
  const evs = pokemon.evs ?? { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 };
  const nature = pokemon.nature ?? "Hardy";
  const maxHp = calculateStat(pokemon.baseStats.hp, level, true, ivs.hp, evs.hp);

  const currentStats: Stats = {
    hp: maxHp,
    attack: calculateStat(pokemon.baseStats.attack, level, false, ivs.attack, evs.attack, getNatureMultiplier(nature, "attack")),
    defense: calculateStat(pokemon.baseStats.defense, level, false, ivs.defense, evs.defense, getNatureMultiplier(nature, "defense")),
    specialAttack: calculateStat(pokemon.baseStats.specialAttack, level, false, ivs.specialAttack, evs.specialAttack, getNatureMultiplier(nature, "specialAttack")),
    specialDefense: calculateStat(pokemon.baseStats.specialDefense, level, false, ivs.specialDefense, evs.specialDefense, getNatureMultiplier(nature, "specialDefense")),
    speed: calculateStat(pokemon.baseStats.speed, level, false, ivs.speed, evs.speed, getNatureMultiplier(nature, "speed")),
  };

  return {
    ...pokemon,
    currentHp: maxHp,
    maxHp,
    currentStats,
    statStages: {
      attack: 0,
      defense: 0,
      specialAttack: 0,
      specialDefense: 0,
      speed: 0,
      accuracy: 0,
      evasion: 0,
    },
    status: null,
    badlyPoisonedTurns: 0,
    sleepTurns: 0,
    isActive: true,
    currentMoves: pokemon.moves.map(m => ({ ...m, pp: m.maxPp })),
    originalTypes: pokemon.types,
    teraType: pokemon.teraType ?? pokemon.types[0],
    terastallized: false,
    auraFarmLockTurns: 0,
    auraFarmSource: undefined,
  };
}

function getStatMultiplier(stages: number): number {
  if (stages >= 0) return (2 + stages) / 2;
  return 2 / (2 - stages);
}

function getAccuracyMultiplier(stages: number): number {
  if (stages >= 0) return (3 + stages) / 3;
  return 3 / (3 - stages);
}

function getEffectiveStat(pokemon: BattlePokemon, stat: StatName): number {
  const base = pokemon.currentStats[stat as keyof Stats] ?? 0;
  const stage = pokemon.statStages[stat] ?? 0;
  return Math.floor(base * getStatMultiplier(stage));
}

function calculateDamage(
  attacker: BattlePokemon,
  defender: BattlePokemon,
  move: Move,
  isCrit: boolean,
  weather: Weather
): { damage: number; effectiveness: number } {
  if (!move.power) return { damage: 0, effectiveness: 1 };

  const level = attacker.level;
  let atk: number;
  let def: number;

  if (move.category === "Physical") {
    atk = getEffectiveStat(attacker, "attack");
    def = getEffectiveStat(defender, "defense");
  } else {
    atk = getEffectiveStat(attacker, "specialAttack");
    def = getEffectiveStat(defender, "specialDefense");
  }

  if (isCrit) {
    atk = Math.floor(attacker.currentStats[move.category === "Physical" ? "attack" : "specialAttack"] * getStatMultiplier(Math.max(0, attacker.statStages[move.category === "Physical" ? "attack" : "specialAttack"])));
    def = Math.floor(defender.currentStats[move.category === "Physical" ? "defense" : "specialDefense"] * getStatMultiplier(Math.min(0, defender.statStages[move.category === "Physical" ? "defense" : "specialDefense"])));
  }

  let power = move.power;

  let weatherMod = 1;
  if (weather === "sun") {
    if (move.type === "Fire") weatherMod = 1.5;
    if (move.type === "Water") weatherMod = 0.5;
  } else if (weather === "rain") {
    if (move.type === "Water") weatherMod = 1.5;
    if (move.type === "Fire") weatherMod = 0.5;
  }

  const effectiveness = getTypeEffectiveness(move.type, defender.types);

  let stab = 1;
  if (attacker.terastallized) {
    const hadOriginalStab = attacker.originalTypes.includes(move.type);
    const hasTeraStab = attacker.teraType === move.type;
    if (hasTeraStab && hadOriginalStab) stab = 2;
    else if (hasTeraStab || hadOriginalStab) stab = 1.5;
  } else {
    stab = attacker.types.includes(move.type) ? 1.5 : 1;
  }

  const burnMod =
    move.category === "Physical" && attacker.status === "burn" ? 0.5 : 1;

  const critMod = isCrit ? 1.5 : 1;

  const randomMod = (85 + Math.floor(Math.random() * 16)) / 100;

  const base = Math.floor(((2 * level) / 5 + 2) * power * (atk / def));
  const dmg = Math.floor((base / 50 + 2) * stab * effectiveness * burnMod * critMod * weatherMod * randomMod);

  return { damage: Math.max(1, dmg), effectiveness };
}

function critCheck(move: Move): boolean {
  const threshold = move.alwaysCrits ? 1 : move.highCritRatio ? 0.125 : 0.0625;
  return Math.random() < threshold;
}

function accuracyCheck(
  move: Move,
  attacker: BattlePokemon,
  defender: BattlePokemon
): boolean {
  if (move.accuracy === null) return true;
  const accStages = attacker.statStages.accuracy - defender.statStages.evasion;
  const accMod = getAccuracyMultiplier(accStages);
  const chance = (move.accuracy / 100) * accMod;
  return Math.random() < chance;
}

function applyStatChange(
  pokemon: BattlePokemon,
  stat: StatName,
  stages: number,
  logs: BattleLogEntry[],
  pokemonName: string
): BattlePokemon {
  const current = pokemon.statStages[stat];
  const clamped = Math.max(-6, Math.min(6, current + stages));
  const actual = clamped - current;
  if (actual === 0) {
    if (stages > 0) logs.push(makeLog(`${pokemonName}'s ${stat} won't go any higher!`, "stat"));
    else logs.push(makeLog(`${pokemonName}'s ${stat} won't go any lower!`, "stat"));
    return pokemon;
  }
  const label = Math.abs(actual) >= 2 ? "sharply " : "";
  const dir = actual > 0 ? "rose" : "fell";
  logs.push(makeLog(`${pokemonName}'s ${stat} ${label}${dir}!`, "stat"));
  return {
    ...pokemon,
    statStages: { ...pokemon.statStages, [stat]: clamped },
  };
}

function tryApplyStatus(
  defender: BattlePokemon,
  status: StatusCondition,
  logs: BattleLogEntry[],
  defenderName: string
): BattlePokemon {
  if (!status) return defender;
  if (defender.status !== null) {
    logs.push(makeLog(`But it failed! ${defenderName} is already ${defender.status.replace("_", " ")}.`, "info"));
    return defender;
  }
  if (status === "paralysis" && defender.types.includes("Electric")) {
    logs.push(makeLog(`It doesn't affect ${defenderName}...`, "immune"));
    return defender;
  }
  if ((status === "burn") && defender.types.includes("Fire")) {
    logs.push(makeLog(`It doesn't affect ${defenderName}...`, "immune"));
    return defender;
  }
  if ((status === "poison" || status === "badly_poisoned") && (defender.types.includes("Poison") || defender.types.includes("Steel"))) {
    logs.push(makeLog(`It doesn't affect ${defenderName}...`, "immune"));
    return defender;
  }

  const msg: Record<NonNullable<StatusCondition>, string> = {
    burn: `${defenderName} was burned!`,
    paralysis: `${defenderName} was paralyzed! It may be unable to move!`,
    poison: `${defenderName} was poisoned!`,
    badly_poisoned: `${defenderName} was badly poisoned!`,
    sleep: `${defenderName} fell asleep!`,
    freeze: `${defenderName} was frozen solid!`,
    faint: "",
  };

  logs.push(makeLog(msg[status] ?? "", "status"));
  return { ...defender, status };
}

function applyEndOfTurnEffects(
  pokemon: BattlePokemon,
  logs: BattleLogEntry[],
  name: string,
  weather: Weather
): BattlePokemon {
  let p = { ...pokemon };

  if (p.status === "burn") {
    const dmg = Math.max(1, Math.floor(p.maxHp / 16));
    p = { ...p, currentHp: Math.max(0, p.currentHp - dmg) };
    logs.push(makeLog(`${name} is hurt by its burn! (${dmg} HP, ${Math.round((dmg / p.maxHp) * 100)}%)`, "status"));
  } else if (p.status === "poison") {
    const dmg = Math.max(1, Math.floor(p.maxHp / 8));
    p = { ...p, currentHp: Math.max(0, p.currentHp - dmg) };
    logs.push(makeLog(`${name} is hurt by poison! (${dmg} HP, ${Math.round((dmg / p.maxHp) * 100)}%)`, "status"));
  } else if (p.status === "badly_poisoned") {
    const turns = p.badlyPoisonedTurns + 1;
    const dmg = Math.max(1, Math.floor((p.maxHp * turns) / 16));
    p = { ...p, currentHp: Math.max(0, p.currentHp - dmg), badlyPoisonedTurns: turns };
    logs.push(makeLog(`${name} is hurt by poison! (${dmg} HP, ${Math.round((dmg / p.maxHp) * 100)}%)`, "status"));
  }

  if (weather === "sandstorm" && !p.types.includes("Rock") && !p.types.includes("Steel") && !p.types.includes("Ground")) {
    const dmg = Math.max(1, Math.floor(p.maxHp / 16));
    p = { ...p, currentHp: Math.max(0, p.currentHp - dmg) };
    logs.push(makeLog(`${name} is buffeted by the sandstorm! (${dmg} HP)`, "weather"));
  }

  if (weather === "hail" && !p.types.includes("Ice")) {
    const dmg = Math.max(1, Math.floor(p.maxHp / 16));
    p = { ...p, currentHp: Math.max(0, p.currentHp - dmg) };
    logs.push(makeLog(`${name} is buffeted by the hail! (${dmg} HP)`, "weather"));
  }

  return p;
}

function terastallize(
  pokemon: BattlePokemon,
  logs: BattleLogEntry[],
  name: string
): BattlePokemon {
  if (pokemon.terastallized) return pokemon;
  logs.push(makeLog(`${name} terastallized into ${pokemon.teraType} type!`, "info"));
  return {
    ...pokemon,
    types: [pokemon.teraType],
    terastallized: true,
  };
}

export function executeTurn(
  state: BattleState,
  playerMoveIndex: number,
  opponentMoveIndex: number,
  playerTerastallize: boolean = false,
  opponentTerastallize: boolean = false,
  playerHasBackup: boolean = false,
  opponentHasBackup: boolean = false
): BattleState {
  const logs: BattleLogEntry[] = [];
  let player = { ...state.playerPokemon };
  let opponent = { ...state.opponentPokemon };
  let weather = state.weather;
  let weatherTurns = state.weatherTurns;
  let playerTeraUsed = state.playerTeraUsed;
  let opponentTeraUsed = state.opponentTeraUsed;

  if (player.ability === "Aura Farm" && opponent.auraFarmSource !== player.id) {
    opponent = { ...opponent, auraFarmLockTurns: 3, auraFarmSource: player.id };
    logs.push(makeLog(`${player.name}'s Aura Farm trapped ${opponent.name}! ${opponent.name} can't attack for 3 turns.`, "status"));
  }

  if (opponent.ability === "Aura Farm" && player.auraFarmSource !== opponent.id) {
    player = { ...player, auraFarmLockTurns: 3, auraFarmSource: opponent.id };
    logs.push(makeLog(`${opponent.name}'s Aura Farm trapped ${player.name}! ${player.name} can't attack for 3 turns.`, "status"));
  }

  if (playerTerastallize && !playerTeraUsed) {
    player = terastallize(player, logs, player.name);
    playerTeraUsed = true;
  }

  if (opponentTerastallize && !opponentTeraUsed) {
    opponent = terastallize(opponent, logs, opponent.name);
    opponentTeraUsed = true;
  }

  const playerMove = player.currentMoves[playerMoveIndex];
  const opponentMove = opponent.currentMoves[opponentMoveIndex];

  const playerPriority = playerMove?.priority ?? 0;
  const opponentPriority = opponentMove?.priority ?? 0;

  let playerGoesFirst: boolean;
  if (playerPriority !== opponentPriority) {
    playerGoesFirst = playerPriority > opponentPriority;
  } else {
    const playerSpeed = getEffectiveStat(player, "speed") * (player.status === "paralysis" ? 0.5 : 1);
    const opponentSpeed = getEffectiveStat(opponent, "speed") * (opponent.status === "paralysis" ? 0.5 : 1);
    if (playerSpeed !== opponentSpeed) {
      playerGoesFirst = playerSpeed > opponentSpeed;
    } else {
      playerGoesFirst = Math.random() < 0.5;
    }
  }

  function useMove(
    attacker: BattlePokemon,
    defender: BattlePokemon,
    move: Move,
    moveIndex: number,
    attackerName: string,
    defenderName: string,
    isAttackerPlayer: boolean
  ): { attacker: BattlePokemon; defender: BattlePokemon } {
    if (!move) return { attacker, defender };

    if ((attacker.auraFarmLockTurns ?? 0) > 0) {
      const turnsLeft = attacker.auraFarmLockTurns ?? 0;
      logs.push(makeLog(`${attackerName} can't attack because of Aura Farm! (${turnsLeft} turn${turnsLeft === 1 ? "" : "s"} left)`, "status"));
      return { attacker: { ...attacker, auraFarmLockTurns: Math.max(0, turnsLeft - 1) }, defender };
    }

    if (attacker.status === "sleep") {
      const shouldWake = Math.random() < 0.33;
      if (shouldWake) {
        attacker = { ...attacker, status: null, sleepTurns: 0 };
        logs.push(makeLog(`${attackerName} woke up!`, "status"));
      } else {
        attacker = { ...attacker, sleepTurns: attacker.sleepTurns + 1 };
        logs.push(makeLog(`${attackerName} is fast asleep.`, "status"));
        return { attacker, defender };
      }
    }

    if (attacker.status === "freeze") {
      const shouldThaw = Math.random() < 0.2;
      if (shouldThaw) {
        attacker = { ...attacker, status: null };
        logs.push(makeLog(`${attackerName} thawed out!`, "status"));
      } else {
        logs.push(makeLog(`${attackerName} is frozen solid!`, "status"));
        return { attacker, defender };
      }
    }

    if (attacker.status === "paralysis") {
      if (Math.random() < 0.25) {
        logs.push(makeLog(`${attackerName} is paralyzed! It can't move!`, "status"));
        return { attacker, defender };
      }
    }

    const newMoves = attacker.currentMoves.map((m, i) =>
      i === moveIndex ? { ...m, pp: Math.max(0, m.pp - 1) } : m
    );
    attacker = { ...attacker, currentMoves: newMoves };

    logs.push(makeLog(`${attackerName} used ${move.name}!`, "info"));

    if (move.category === "Status") {
      if (move.healPercent) {
        const heal = Math.floor(attacker.maxHp * move.healPercent / 100);
        const actualHeal = Math.min(heal, attacker.maxHp - attacker.currentHp);
        attacker = { ...attacker, currentHp: attacker.currentHp + actualHeal };
        logs.push(makeLog(`${attackerName} restored ${actualHeal} HP!`, "heal"));
      }

      if (move.selfStatChanges) {
        for (const sc of move.selfStatChanges) {
          attacker = applyStatChange(attacker, sc.stat, sc.stages, logs, attackerName);
        }
      }

      if (move.statChanges) {
        if (!accuracyCheck(move, attacker, defender)) {
          logs.push(makeLog(`${attackerName}'s attack missed!`, "miss"));
          return { attacker, defender };
        }
        for (const sc of move.statChanges) {
          defender = applyStatChange(defender, sc.stat, sc.stages, logs, defenderName);
        }
      }

      if (move.effect && move.effectChance && Math.random() * 100 < move.effectChance) {
        defender = tryApplyStatus(defender, move.effect, logs, defenderName);
      }

      return { attacker, defender };
    }

    if (!accuracyCheck(move, attacker, defender)) {
      logs.push(makeLog(`${attackerName}'s attack missed!`, "miss"));
      return { attacker, defender };
    }

    const isCrit = critCheck(move);
    const { damage, effectiveness } = calculateDamage(attacker, defender, move, isCrit, weather);

    if (effectiveness === 0) {
      logs.push(makeLog(`It had no effect on ${defenderName}!`, "immune"));
      return { attacker, defender };
    }

    const effectLabel = getEffectivenessLabel(effectiveness);
    if (isCrit) logs.push(makeLog("A critical hit!", "critical"));
    if (effectLabel) {
      const logType = effectiveness > 1 ? "super" : "not_very";
      logs.push(makeLog(effectLabel, logType));
    }

    defender = { ...defender, currentHp: Math.max(0, defender.currentHp - damage) };
    logs.push(makeLog(`${defenderName} took ${damage} damage (${Math.round((damage / defender.maxHp) * 100)}%)!`, "damage"));

    if (defender.ability === "Spiny Body" && move.category === "Physical" && damage > 0) {
      attacker = { ...attacker, currentHp: Math.max(0, attacker.currentHp - damage) };
      logs.push(makeLog(`${defenderName}'s Spiny Body dealt ${damage} damage back to ${attackerName}!`, "damage"));
    }

    if (move.recoilPercent) {
      const recoil = Math.max(1, Math.floor(damage * move.recoilPercent / 100));
      attacker = { ...attacker, currentHp: Math.max(0, attacker.currentHp - recoil) };
      logs.push(makeLog(`${attackerName} was hurt by recoil! (${recoil} HP)`, "damage"));
    }

    if (move.healPercent && (move.category as string) !== "Status") {
      const heal = Math.floor(damage * move.healPercent / 100);
      attacker = { ...attacker, currentHp: Math.min(attacker.maxHp, attacker.currentHp + heal) };
      logs.push(makeLog(`${attackerName} restored ${heal} HP!`, "heal"));
    }

    if (move.statChanges && move.effectChance) {
      if (Math.random() * 100 < move.effectChance) {
        for (const sc of move.statChanges) {
          defender = applyStatChange(defender, sc.stat, sc.stages, logs, defenderName);
        }
      }
    }

    if (move.selfStatChanges) {
      for (const sc of move.selfStatChanges) {
        attacker = applyStatChange(attacker, sc.stat, sc.stages, logs, attackerName);
      }
    }

    if (move.effect && move.effectChance) {
      if (Math.random() * 100 < move.effectChance) {
        defender = tryApplyStatus(defender, move.effect, logs, defenderName);
      }
    }

    return { attacker, defender };
  }

  const first = playerGoesFirst
    ? { attacker: player, defender: opponent, move: playerMove, moveIndex: playerMoveIndex, isPlayer: true }
    : { attacker: opponent, defender: player, move: opponentMove, moveIndex: opponentMoveIndex, isPlayer: false };

  const second = playerGoesFirst
    ? { attacker: opponent, defender: player, move: opponentMove, moveIndex: opponentMoveIndex, isPlayer: false }
    : { attacker: player, defender: opponent, move: playerMove, moveIndex: playerMoveIndex, isPlayer: true };

  {
    const result = useMove(
      first.attacker, first.defender, first.move, first.moveIndex,
      first.isPlayer ? player.name : opponent.name,
      first.isPlayer ? opponent.name : player.name,
      first.isPlayer
    );
    if (first.isPlayer) {
      player = result.attacker;
      opponent = result.defender;
    } else {
      opponent = result.attacker;
      player = result.defender;
    }
  }

  if (opponent.currentHp <= 0) {
    opponent = { ...opponent, currentHp: 0, status: "faint" };
    logs.push(makeLog(`${opponent.name} fainted!`, "info"));
  }
  if (player.currentHp <= 0) {
    player = { ...player, currentHp: 0, status: "faint" };
    logs.push(makeLog(`${player.name} fainted!`, "info"));
  }

  if (player.currentHp > 0 && opponent.currentHp > 0) {
    const result = useMove(
      second.attacker, second.defender, second.move, second.moveIndex,
      second.isPlayer ? player.name : opponent.name,
      second.isPlayer ? opponent.name : player.name,
      second.isPlayer
    );
    if (second.isPlayer) {
      player = result.attacker;
      opponent = result.defender;
    } else {
      opponent = result.attacker;
      player = result.defender;
    }

    if (opponent.currentHp <= 0) {
      opponent = { ...opponent, currentHp: 0, status: "faint" };
      logs.push(makeLog(`${opponent.name} fainted!`, "info"));
    }
    if (player.currentHp <= 0) {
      player = { ...player, currentHp: 0, status: "faint" };
      logs.push(makeLog(`${player.name} fainted!`, "info"));
    }
  }

  if (player.currentHp > 0 && opponent.currentHp > 0) {
    if (weatherTurns > 0) {
      weatherTurns--;
      if (weatherTurns === 0) {
        logs.push(makeLog(`The ${weather} subsided.`, "weather"));
        weather = "none";
      } else {
        const weatherMsg: Record<Weather, string> = {
          sun: "The sunlight is strong.",
          rain: "Rain continues to fall.",
          sandstorm: "The sandstorm rages.",
          hail: "Hail continues to fall.",
          none: "",
        };
        if (weatherMsg[weather]) logs.push(makeLog(weatherMsg[weather], "weather"));
      }
    }

    player = applyEndOfTurnEffects(player, logs, player.name, weather);
    opponent = applyEndOfTurnEffects(opponent, logs, opponent.name, weather);

    if (opponent.currentHp <= 0) {
      opponent = { ...opponent, currentHp: 0, status: "faint" };
      logs.push(makeLog(`${opponent.name} fainted!`, "info"));
    }
    if (player.currentHp <= 0) {
      player = { ...player, currentHp: 0, status: "faint" };
      logs.push(makeLog(`${player.name} fainted!`, "info"));
    }
  }

  let winner: "player" | "opponent" | null = null;
  let phase = state.phase;
  if (opponent.currentHp <= 0 && player.currentHp <= 0) {
    winner = null;
    phase = "game_over";
    logs.push(makeLog("It's a draw!", "info"));
  } else if (opponent.currentHp <= 0 && opponentHasBackup) {
    winner = null;
    phase = "select_move";
    logs.push(makeLog(`${opponent.name}'s team needs to send in another Pokémon!`, "info"));
  } else if (player.currentHp <= 0 && playerHasBackup) {
    winner = null;
    phase = "select_move";
    logs.push(makeLog(`${player.name}'s team needs to send in another Pokémon!`, "info"));
  } else if (opponent.currentHp <= 0) {
    winner = "player";
    phase = "game_over";
    logs.push(makeLog(`${player.name} wins! Congratulations!`, "info"));
  } else if (player.currentHp <= 0) {
    winner = "opponent";
    phase = "game_over";
    logs.push(makeLog(`${opponent.name} wins! Better luck next time!`, "info"));
  } else {
    phase = "select_move";
  }

  return {
    ...state,
    playerPokemon: player,
    opponentPokemon: opponent,
    turn: state.turn + 1,
    log: [...state.log, ...logs],
    phase,
    winner,
    weather,
    weatherTurns,
    playerTeraUsed,
    opponentTeraUsed,
  };
}

export function getOpponentMove(opponent: BattlePokemon): number {
  const usableMoves = opponent.currentMoves
    .map((m, i) => ({ m, i }))
    .filter(({ m }) => m.pp > 0);
  if (usableMoves.length === 0) return 0;
  return usableMoves[Math.floor(Math.random() * usableMoves.length)].i;
}

export function initBattle(playerPokemon: Pokemon, opponentPokemon: Pokemon): BattleState {
  logIdCounter = 0;
  const player = createBattlePokemon(playerPokemon);
  const opponent = createBattlePokemon(opponentPokemon);
  return {
    playerPokemon: player,
    opponentPokemon: opponent,
    turn: 1,
    log: [
      makeLog(`A wild ${opponent.name} appeared!`, "info"),
      makeLog(`Go! ${player.name}!`, "info"),
    ],
    phase: "select_move",
    winner: null,
    weather: "none",
    weatherTurns: 0,
    playerTeraUsed: false,
    opponentTeraUsed: false,
  };
}
