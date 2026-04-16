import type { BattlePokemon } from "../data/types";
import { HPBar } from "./HPBar";
import { StatusBadge } from "./StatusBadge";
import { TypeBadge } from "./TypeBadge";

interface PokemonInfoProps {
  pokemon: BattlePokemon;
  side: "player" | "opponent";
}

export function PokemonInfo({ pokemon, side }: PokemonInfoProps) {
  const isPlayer = side === "player";
  const hpPct = (pokemon.currentHp / pokemon.maxHp) * 100;

  return (
    <div
      className={`bg-card/90 border border-border rounded-xl p-3 backdrop-blur-sm shadow-lg
        ${isPlayer ? "w-64" : "w-64"}
      `}
      data-testid={`pokemon-info-${side}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-sm text-foreground truncate">{pokemon.name}</span>
            <span className="text-xs text-muted-foreground">Lv{pokemon.level}</span>
            <StatusBadge status={pokemon.status} />
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            {pokemon.types.map(t => (
              <TypeBadge key={t} type={t} size="sm" />
            ))}
          </div>
        </div>
      </div>

      <HPBar current={pokemon.currentHp} max={pokemon.maxHp} showNumbers={isPlayer} />

      {isPlayer && (
        <div className="mt-2 grid grid-cols-3 gap-1 text-[9px] text-muted-foreground">
          {(["attack", "defense", "specialAttack", "specialDefense", "speed"] as const).map(stat => {
            const stage = pokemon.statStages[stat];
            return (
              <div key={stat} className="flex items-center gap-0.5">
                <span className="uppercase font-medium">
                  {stat === "specialAttack" ? "SpA" : stat === "specialDefense" ? "SpD" : stat.slice(0, 3).toUpperCase()}
                </span>
                {stage !== 0 && (
                  <span className={stage > 0 ? "text-green-400" : "text-red-400"}>
                    {stage > 0 ? "+" : ""}{stage}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
