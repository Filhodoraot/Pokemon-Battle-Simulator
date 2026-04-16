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
  const item = pokemon.item && pokemon.item !== "none" ? pokemon.item : "Sem item";
  const ability = pokemon.ability ?? "Não informada";
  const speedMin = Math.floor(((2 * pokemon.baseStats.speed) * pokemon.level / 100) + 5);
  const speedMax = Math.floor(Math.floor(((2 * pokemon.baseStats.speed + 31 + Math.floor(252 / 4)) * pokemon.level / 100) + 5) * 1.1);

  return (
    <div
      className={`group relative bg-card/90 border border-border rounded-xl p-3 backdrop-blur-sm shadow-lg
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
      <div className={`pointer-events-none absolute ${isPlayer ? "right-0 bottom-full mb-2" : "left-0 top-full mt-2"} z-50 hidden w-64 rounded-xl border border-border bg-card p-3 text-left shadow-2xl group-hover:block`}>
        <div className="text-xs font-bold text-foreground mb-2">{pokemon.name}</div>
        <div className="space-y-1 text-xs text-muted-foreground">
          <div className="flex gap-1 items-center">
            <span className="w-20 text-muted-foreground/70">Tipo</span>
            <span className="flex gap-1">{pokemon.types.map(t => <TypeBadge key={t} type={t} size="xs" />)}</span>
          </div>
          {isPlayer ? (
            <>
              <div><span className="inline-block w-20 text-muted-foreground/70">Item</span><span className="text-foreground">{item}</span></div>
              <div><span className="inline-block w-20 text-muted-foreground/70">Habilidade</span><span className="text-foreground">{ability}</span></div>
              <div><span className="inline-block w-20 text-muted-foreground/70">Tera Type</span><span className="text-foreground">{pokemon.teraType}</span></div>
            </>
          ) : (
            <>
              <div><span className="inline-block w-20 text-muted-foreground/70">Item</span><span className="text-foreground">{item}</span></div>
              <div><span className="inline-block w-20 text-muted-foreground/70">Speed</span><span className="text-foreground">{speedMin} - {speedMax}</span></div>
              <div><span className="inline-block w-20 text-muted-foreground/70">Tera Type</span><span className="text-foreground">{pokemon.terastallized ? pokemon.teraType : "Não revelado"}</span></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
