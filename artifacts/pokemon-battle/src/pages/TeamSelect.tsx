import { useMemo, useState } from "react";
import { POKEMON_ROSTER } from "../data/pokemon";
import type { Pokemon } from "../data/types";
import { BATTLE_FORMATS, FORMAT_LABELS, TIER_COLORS, getPokemonForFormat, type BattleFormat } from "../data/formats";
import { TypeBadge } from "../components/TypeBadge";
import { calculateStat } from "../engine/battleEngine";

interface TeamSelectProps {
  onStart: (player: Pokemon, opponent: Pokemon) => void;
  onBack?: () => void;
}

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Atk",
  defense: "Def",
  specialAttack: "SpA",
  specialDefense: "SpD",
  speed: "Spe",
};

function StatBar({ value, max = 180 }: { value: number; max?: number }) {
  const pct = Math.min(100, (value / max) * 100);
  const color = value >= 100 ? "bg-green-500" : value >= 70 ? "bg-blue-500" : value >= 50 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all duration-300`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-mono text-foreground/70 w-7 text-right">{value}</span>
    </div>
  );
}

function PokemonCard({
  pokemon,
  selected,
  onSelect,
}: {
  pokemon: Pokemon;
  selected: boolean;
  onSelect: () => void;
}) {
  const hp = calculateStat(pokemon.baseStats.hp, pokemon.level, true);
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left rounded-xl border p-3 transition-all hover:scale-[1.02] cursor-pointer
        ${selected
          ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
          : "border-border bg-card/60 hover:border-border/80 hover:bg-card/80"
        }
      `}
      data-testid={`pokemon-card-${pokemon.id}`}
    >
      <div className="flex items-center gap-3">
        <img
          src={pokemon.spriteUrl}
          alt={pokemon.name}
          className="w-14 h-14 object-contain pixelated"
          style={{ imageRendering: "pixelated" }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            <span className="font-bold text-sm text-foreground">{pokemon.name}</span>
            <span className="text-xs text-muted-foreground">Lv{pokemon.level}</span>
            <span className="text-[9px] px-1 py-0 rounded font-bold" style={{ color: TIER_COLORS[pokemon.tier], background: `${TIER_COLORS[pokemon.tier]}20` }}>
              {pokemon.tier}
            </span>
          </div>
          <div className="flex gap-1 flex-wrap mb-2">
            {pokemon.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}
          </div>
          <div className="space-y-0.5">
            {Object.entries(pokemon.baseStats).map(([stat, val]) => (
              <div key={stat} className="flex items-center gap-1.5">
                <span className="text-[9px] text-muted-foreground w-7 font-medium">{STAT_LABELS[stat]}</span>
                <StatBar value={stat === "hp" ? hp : calculateStat(val, pokemon.level, false)} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-border/50">
        <div className="flex flex-wrap gap-1">
          {pokemon.moves.map(m => (
            <span key={m.id} className={`type-${m.type} text-[9px] font-medium px-1.5 py-0.5 rounded`}>
              {m.name}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export function TeamSelect({ onStart, onBack }: TeamSelectProps) {
  const [playerChoice, setPlayerChoice] = useState<string | null>(null);
  const [opponentChoice, setOpponentChoice] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"player" | "opponent">("player");
  const [format, setFormat] = useState<BattleFormat>("Uber");
  const availablePokemon = useMemo(() => getPokemonForFormat(format, POKEMON_ROSTER), [format]);

  const playerPokemon = POKEMON_ROSTER.find(p => p.id === playerChoice) ?? null;
  const opponentPokemon = POKEMON_ROSTER.find(p => p.id === opponentChoice) ?? null;

  const canStart = playerChoice !== null && opponentChoice !== null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBack && (
              <button onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg hover:bg-muted transition-colors cursor-pointer" data-testid="back-to-home">
                ← Back
              </button>
            )}
            <div className="text-xl font-bold text-primary tracking-tight">
              ⚡ Quick Battle
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {FORMAT_LABELS[format]}
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-1">Team Selection</h1>
          <p className="text-muted-foreground text-sm">
            Choose a Pokémon for each side, then start the battle
          </p>
          <div className="mt-3 flex justify-center gap-2">
            {BATTLE_FORMATS.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setFormat(item);
                  setPlayerChoice(null);
                  setOpponentChoice(null);
                  setActiveTab("player");
                }}
                className={`px-3 py-1 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                  format === item ? "border-current" : "border-border text-muted-foreground hover:text-foreground"
                }`}
                style={format === item ? { color: TIER_COLORS[item], background: `${TIER_COLORS[item]}20` } : {}}
              >
                {FORMAT_LABELS[item]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 mb-4 border-b border-border">
          <button
            onClick={() => setActiveTab("player")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px
              ${activeTab === "player" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            data-testid="tab-player"
          >
            Your Pokémon
            {playerPokemon && <span className="ml-2 text-xs text-green-400">✓ {playerPokemon.name}</span>}
          </button>
          <button
            onClick={() => setActiveTab("opponent")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px
              ${activeTab === "opponent" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            data-testid="tab-opponent"
          >
            Opponent Pokémon
            {opponentPokemon && <span className="ml-2 text-xs text-green-400">✓ {opponentPokemon.name}</span>}
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {availablePokemon.map(pokemon => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              selected={activeTab === "player" ? playerChoice === pokemon.id : opponentChoice === pokemon.id}
              onSelect={() => {
                if (activeTab === "player") {
                  setPlayerChoice(pokemon.id);
                  setActiveTab("opponent");
                } else {
                  setOpponentChoice(pokemon.id);
                }
              }}
            />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {playerPokemon ? (
              <div className="flex items-center gap-2 bg-card px-3 py-1.5 rounded-lg border border-border">
                <img src={playerPokemon.spriteUrl} alt={playerPokemon.name} className="w-8 h-8 object-contain" style={{ imageRendering: "pixelated" }} />
                <span className="font-medium text-foreground">{playerPokemon.name}</span>
              </div>
            ) : (
              <div className="bg-muted/50 px-3 py-1.5 rounded-lg border border-dashed border-border text-muted-foreground">
                Choose your Pokémon
              </div>
            )}
            <span className="text-xl font-bold text-muted-foreground">vs</span>
            {opponentPokemon ? (
              <div className="flex items-center gap-2 bg-card px-3 py-1.5 rounded-lg border border-border">
                <img src={opponentPokemon.spriteUrl} alt={opponentPokemon.name} className="w-8 h-8 object-contain" style={{ imageRendering: "pixelated" }} />
                <span className="font-medium text-foreground">{opponentPokemon.name}</span>
              </div>
            ) : (
              <div className="bg-muted/50 px-3 py-1.5 rounded-lg border border-dashed border-border text-muted-foreground">
                Choose opponent
              </div>
            )}
          </div>

          <button
            onClick={() => {
              if (playerPokemon && opponentPokemon) {
                onStart(playerPokemon, opponentPokemon);
              }
            }}
            disabled={!canStart}
            className={`px-8 py-3 rounded-xl font-bold text-sm transition-all
              ${canStart
                ? "bg-primary text-primary-foreground hover:brightness-110 active:scale-95 shadow-lg shadow-primary/30 cursor-pointer"
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
              }
            `}
            data-testid="start-battle-button"
          >
            {canStart ? "⚔️ Start Battle!" : "Select both Pokémon to start"}
          </button>
        </div>
      </div>
    </div>
  );
}
