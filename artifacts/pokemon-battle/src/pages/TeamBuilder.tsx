import { useState, useMemo, useCallback } from "react";
import { POKEMON_ROSTER } from "../data/pokemon";
import { MOVES } from "../data/moves";
import { ITEMS, ITEM_CATEGORIES } from "../data/items";
import { NATURES, getNatureMultiplier, NATURE_STAT_LABELS } from "../data/natures";
import type { Pokemon, IVs, EVs, PokemonType } from "../data/types";
import type { Move } from "../data/types";
import { BATTLE_FORMATS, FORMAT_LABELS, TIER_COLORS, isPokemonAllowedInFormat, type BattleFormat } from "../data/formats";
import { TypeBadge } from "../components/TypeBadge";
import { calculateStat } from "../engine/battleEngine";

const EV_TOTAL_CAP = 508;
const EV_STAT_CAP = 252;

const STAT_KEYS = ["hp", "attack", "defense", "specialAttack", "specialDefense", "speed"] as const;
type StatKey = typeof STAT_KEYS[number];
const POKEMON_TYPES: PokemonType[] = ["Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy"];

const STAT_LABELS: Record<StatKey, string> = {
  hp: "HP", attack: "Atk", defense: "Def",
  specialAttack: "SpA", specialDefense: "SpD", speed: "Spe",
};

const STAT_COLORS: Record<StatKey, string> = {
  hp: "#4ade80", attack: "#f87171", defense: "#fb923c",
  specialAttack: "#60a5fa", specialDefense: "#22d3ee", speed: "#e879f9",
};

type StatColor = "green" | "yellow" | "red";
function getStatColor(pct: number): StatColor {
  if (pct >= 66) return "green";
  if (pct >= 33) return "yellow";
  return "red";
}

const COLOR_MAP: Record<StatColor, string> = {
  green: "#4ade80",
  yellow: "#facc15",
  red: "#f87171",
};

const ALL_MOVES = Object.values(MOVES).sort((a, b) => a.name.localeCompare(b.name));

export interface SavedTeam {
  id: string;
  name: string;
  pokemon: Pokemon[];
  createdAt: number;
  updatedAt: number;
}

interface EditedPokemon extends Pokemon {
  ivs: IVs;
  evs: EVs;
  nature: string;
  item: string;
  nickname: string;
  teraType: PokemonType;
}

function makeEdited(p: Pokemon): EditedPokemon {
  return {
    ...p,
    ivs: p.ivs ?? { hp: 31, attack: 31, defense: 31, specialAttack: 31, specialDefense: 31, speed: 31 },
    evs: p.evs ?? { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 },
    nature: p.nature ?? "Hardy",
    item: p.item ?? "none",
    ability: p.ability ?? p.abilities?.[0] ?? "No Ability",
    abilities: p.abilities ?? (p.ability ? [p.ability] : ["No Ability"]),
    nickname: p.nickname ?? "",
    teraType: p.teraType ?? p.types[0],
  };
}

function totalEVs(evs: EVs): number {
  return STAT_KEYS.reduce((s, k) => s + evs[k as StatKey], 0);
}

function calcFinal(p: EditedPokemon, stat: StatKey): number {
  const base = p.baseStats[stat as keyof typeof p.baseStats];
  const iv = p.ivs[stat as keyof IVs];
  const ev = p.evs[stat as keyof EVs];
  const nm = stat === "hp" ? 1 : getNatureMultiplier(p.nature, stat as any);
  return calculateStat(base, p.level, stat === "hp", iv, ev, nm);
}

function MoveSelector({
  move, slot, movePool, onChange,
}: { move: Move | null; slot: number; movePool: Move[]; onChange: (m: Move) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () => movePool.filter(m => m.name.toLowerCase().includes(search.toLowerCase())).slice(0, 60),
    [movePool, search]
  );
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left px-2 py-1.5 rounded border border-border bg-muted/30 hover:bg-muted/60 text-sm transition-colors cursor-pointer flex items-center gap-2"
      >
        {move ? (
          <>
            <span className={`type-${move.type} text-[9px] px-1.5 py-0.5 rounded font-bold shrink-0`}>{move.type}</span>
            <span className="text-foreground font-medium truncate">{move.name}</span>
            <span className="text-muted-foreground text-xs ml-auto shrink-0">{move.category === "Physical" ? "⚔️" : move.category === "Special" ? "✨" : "💤"} {move.power ?? "—"}</span>
          </>
        ) : (
          <span className="text-muted-foreground/50 text-xs">— Slot {slot + 1} —</span>
        )}
      </button>
      {open && (
        <div className="absolute z-50 left-0 top-full mt-1 w-full bg-card border border-border rounded-lg shadow-xl overflow-hidden">
          <input
            autoFocus
            className="w-full px-3 py-2 bg-muted border-b border-border text-sm text-foreground focus:outline-none"
            placeholder="Search moves..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="max-h-48 overflow-y-auto">
            {filtered.map(m => (
              <button
                key={m.id}
                onClick={() => { onChange(m); setOpen(false); setSearch(""); }}
                className="w-full text-left px-3 py-1.5 hover:bg-muted flex items-center gap-2 cursor-pointer"
              >
                <span className={`type-${m.type} text-[9px] px-1.5 py-0.5 rounded font-bold shrink-0`}>{m.type}</span>
                <span className="text-sm text-foreground flex-1">{m.name}</span>
                <span className="text-xs text-muted-foreground">{m.power ?? "—"} / {m.accuracy ?? "—"}%</span>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-4 text-muted-foreground text-xs">No moves found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ItemSelector({ item, onChange }: { item: string; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const current = ITEMS.find(i => i.id === item) ?? ITEMS.find(i => i.id === "none")!;
  const filtered = useMemo(
    () => ITEMS.filter(i =>
      (catFilter === "All" || i.category === catFilter) &&
      i.name.toLowerCase().includes(search.toLowerCase())
    ),
    [search, catFilter]
  );
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left px-2 py-1.5 rounded border border-border bg-muted/30 hover:bg-muted/60 text-sm transition-colors cursor-pointer flex items-center gap-2"
      >
        <span className="text-base shrink-0">{current.icon}</span>
        <span className="text-foreground flex-1 truncate">{current.name}</span>
        <span className="text-muted-foreground text-xs">▾</span>
      </button>
      {open && (
        <div className="absolute z-50 left-0 top-full mt-1 w-64 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
          <div className="p-2 border-b border-border">
            <input
              autoFocus
              className="w-full px-2 py-1.5 bg-muted rounded text-sm text-foreground focus:outline-none mb-1.5"
              placeholder="Search items..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="flex flex-wrap gap-1">
              {["All", ...ITEM_CATEGORIES].map(c => (
                <button key={c} onClick={() => setCatFilter(c)}
                  className={`text-[9px] px-1.5 py-0.5 rounded cursor-pointer border transition-colors
                    ${catFilter === c ? "bg-primary/20 border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
                >{c}</button>
              ))}
            </div>
          </div>
          <div className="max-h-52 overflow-y-auto">
            {filtered.map(i => (
              <button key={i.id} onClick={() => { onChange(i.id); setOpen(false); setSearch(""); }}
                className="w-full text-left px-3 py-1.5 hover:bg-muted flex items-center gap-2 cursor-pointer border-b border-border/20 last:border-0"
              >
                <span className="text-base shrink-0">{i.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-foreground font-medium truncate">{i.name}</div>
                  <div className="text-[10px] text-muted-foreground truncate">{i.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AbilitySelector({ pokemon, onChange }: { pokemon: EditedPokemon; onChange: (ability: string) => void }) {
  const options = Array.from(new Set(pokemon.abilities?.length ? pokemon.abilities : pokemon.ability ? [pokemon.ability] : ["No Ability"]));
  return (
    <select
      value={pokemon.ability ?? options[0]}
      onChange={e => onChange(e.target.value)}
      className="w-full px-2 py-1.5 rounded border border-border bg-muted/30 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
    >
      {options.map(ability => <option key={ability} value={ability}>{ability}</option>)}
    </select>
  );
}

function EVIVRow({
  stat, base, ev, iv, pokemon, onChange,
}: {
  stat: StatKey;
  base: number;
  ev: number;
  iv: number;
  pokemon: EditedPokemon;
  onChange: (stat: StatKey, ev: number, iv: number) => void;
}) {
  const used = totalEVs(pokemon.evs);
  const remaining = EV_TOTAL_CAP - used;
  const nm = stat === "hp" ? 1 : getNatureMultiplier(pokemon.nature, stat as any);
  const final = calculateStat(base, pokemon.level, stat === "hp", iv, ev, nm);
  const pct = Math.min(100, (final / (stat === "hp" ? 714 : 504)) * 100);
  const barColor = STAT_COLORS[stat];
  const natureStat = NATURE_STAT_LABELS[stat as keyof typeof NATURE_STAT_LABELS];
  const nature = NATURES.find(n => n.name === pokemon.nature);
  const isPlus = nature?.plus && NATURE_STAT_LABELS[nature.plus] === natureStat;
  const isMinus = nature?.minus && NATURE_STAT_LABELS[nature.minus] === natureStat;

  function clampEV(val: number): number {
    if (val < 0) return 0;
    if (val > EV_STAT_CAP) return EV_STAT_CAP;
    const free = remaining - ev;
    return Math.min(val, ev + free);
  }

  return (
    <div className="grid grid-cols-[36px_42px_1fr_52px_36px_44px] items-center gap-1 py-0.5">
      <span className="text-xs font-bold text-muted-foreground text-right">
        <span className={isPlus ? "text-red-400" : isMinus ? "text-blue-400" : ""}>{STAT_LABELS[stat]}</span>
      </span>
      <span className="text-xs font-mono text-muted-foreground text-center">{base}</span>

      <div className="flex items-center gap-1">
        <div className="flex-1 relative h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: barColor }} />
        </div>
        <input
          type="range" min={0} max={EV_STAT_CAP} step={4} value={ev}
          onChange={e => onChange(stat, clampEV(parseInt(e.target.value)), iv)}
          className="w-20 accent-primary h-1 cursor-pointer"
        />
      </div>

      <input
        type="number" min={0} max={EV_STAT_CAP} step={4} value={ev}
        onChange={e => onChange(stat, clampEV(parseInt(e.target.value) || 0), iv)}
        className="w-full text-center text-xs bg-muted/40 border border-border rounded px-1 py-0.5 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
      />
      <input
        type="number" min={0} max={31} value={iv}
        onChange={e => onChange(stat, ev, Math.max(0, Math.min(31, parseInt(e.target.value) || 0)))}
        className="w-full text-center text-xs bg-muted/40 border border-border rounded px-1 py-0.5 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-ring"
      />
      <span className={`text-xs font-bold font-mono text-right ${isPlus ? "text-red-400" : isMinus ? "text-blue-400" : "text-foreground"}`}>
        {final}
      </span>
    </div>
  );
}

function PokemonEditor({
  pokemon, onUpdate, onRemove,
}: { pokemon: EditedPokemon; onUpdate: (p: EditedPokemon) => void; onRemove: () => void }) {
  const evUsed = totalEVs(pokemon.evs);
  const evLeft = EV_TOTAL_CAP - evUsed;
  const movePool = useMemo(() => {
    const ids = pokemon.availableMoveIds ?? pokemon.moves.map((move) => move.id);
    const moves = ids.map((id) => MOVES[id]).filter(Boolean);
    return moves.length ? moves.sort((a, b) => a.name.localeCompare(b.name)) : ALL_MOVES;
  }, [pokemon.availableMoveIds, pokemon.moves]);

  function updateEV(stat: StatKey, ev: number, iv: number) {
    onUpdate({
      ...pokemon,
      evs: { ...pokemon.evs, [stat]: ev },
      ivs: { ...pokemon.ivs, [stat]: iv },
    });
  }

  function updateMove(index: number, move: Move) {
    const newMoves = [...pokemon.moves];
    newMoves[index] = { ...move, pp: move.maxPp, maxPp: move.maxPp };
    onUpdate({ ...pokemon, moves: newMoves });
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Pokémon header */}
      <div className="flex items-start gap-3 p-3 border-b border-border bg-card/60">
        <div className="relative shrink-0">
          <img src={pokemon.spriteUrl} alt={pokemon.name} className="w-20 h-20 object-contain"
            style={{ imageRendering: "pixelated" }}
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <input
              value={pokemon.nickname}
              onChange={e => onUpdate({ ...pokemon, nickname: e.target.value })}
              placeholder={pokemon.name}
              className="bg-muted/50 border border-border rounded px-2 py-0.5 text-sm font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-32"
            />
            <span className="text-xs text-muted-foreground font-mono">#{String(pokemon.pokedexId).padStart(3, "0")}</span>
            <div className="flex gap-1">
              {pokemon.types.map(t => <TypeBadge key={t} type={t} size="sm" />)}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="text-[9px] uppercase tracking-wider text-muted-foreground block mb-0.5">Item</label>
              <ItemSelector item={pokemon.item} onChange={id => onUpdate({ ...pokemon, item: id })} />
            </div>
            <div>
              <label className="text-[9px] uppercase tracking-wider text-muted-foreground block mb-0.5">Nature</label>
              <select
                value={pokemon.nature}
                onChange={e => onUpdate({ ...pokemon, nature: e.target.value })}
                className="w-full px-2 py-1.5 rounded border border-border bg-muted/30 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              >
                {NATURES.map(n => {
                  const label = n.plus && n.minus
                    ? `${n.name} (+${NATURE_STAT_LABELS[n.plus]}, -${NATURE_STAT_LABELS[n.minus]})`
                    : n.name;
                  return <option key={n.name} value={n.name}>{label}</option>;
                })}
              </select>
            </div>
            <div>
              <label className="text-[9px] uppercase tracking-wider text-muted-foreground block mb-0.5">Tera Type</label>
              <select
                value={pokemon.teraType}
                onChange={e => onUpdate({ ...pokemon, teraType: e.target.value as PokemonType })}
                className="w-full px-2 py-1.5 rounded border border-border bg-muted/30 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              >
                {POKEMON_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[9px] uppercase tracking-wider text-muted-foreground block mb-0.5">Ability</label>
              <AbilitySelector pokemon={pokemon} onChange={ability => onUpdate({ ...pokemon, ability })} />
            </div>
          </div>
          <div className="text-[10px] text-muted-foreground">
            {pokemon.abilities && pokemon.abilities.length > 1
              ? "Habilidades disponíveis encontradas para escolha."
              : "Só encontrei uma habilidade nos dados importados para este Pokémon."}
          </div>
        </div>
        <button onClick={onRemove}
          className="text-muted-foreground hover:text-red-400 transition-colors cursor-pointer px-1 text-lg shrink-0"
          title="Remove from team">✕</button>
      </div>

      {/* Moves */}
      <div className="p-3 border-b border-border">
        <div className="text-[9px] uppercase tracking-wider text-muted-foreground mb-1.5">Moves</div>
        <div className="space-y-1.5">
          {[0, 1, 2, 3].map(i => (
            <MoveSelector key={i} slot={i} move={pokemon.moves[i] ?? null} movePool={movePool} onChange={m => updateMove(i, m)} />
          ))}
        </div>
      </div>

      {/* EVs / IVs */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] uppercase tracking-wider text-muted-foreground">Stats (EVs / IVs)</span>
          <span className={`text-xs font-mono font-bold ${evLeft === 0 ? "text-yellow-400" : evLeft < 50 ? "text-orange-400" : "text-green-400"}`}>
            {evLeft} EVs restantes
          </span>
        </div>
        <div className="grid grid-cols-[36px_42px_1fr_52px_36px_44px] gap-1 mb-1">
          <span className="text-[9px] text-muted-foreground/60 text-right">Stat</span>
          <span className="text-[9px] text-muted-foreground/60 text-center">Base</span>
          <span className="text-[9px] text-muted-foreground/60 text-center">EV slider</span>
          <span className="text-[9px] text-muted-foreground/60 text-center">EVs</span>
          <span className="text-[9px] text-muted-foreground/60 text-center">IVs</span>
          <span className="text-[9px] text-muted-foreground/60 text-right">Final</span>
        </div>
        {STAT_KEYS.map(stat => (
          <EVIVRow
            key={stat}
            stat={stat}
            base={pokemon.baseStats[stat as keyof typeof pokemon.baseStats]}
            ev={pokemon.evs[stat as keyof EVs]}
            iv={pokemon.ivs[stat as keyof IVs]}
            pokemon={pokemon}
            onChange={updateEV}
          />
        ))}

        {/* EV total bar */}
        <div className="mt-2 pt-2 border-t border-border/50">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
            <span>EV total usado: {evUsed} / {EV_TOTAL_CAP}</span>
            <button
              onClick={() => onUpdate({ ...pokemon, evs: { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 } })}
              className="text-red-400 hover:text-red-300 cursor-pointer"
            >Zerar EVs</button>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${(evUsed / EV_TOTAL_CAP) * 100}%`,
                backgroundColor: evUsed >= EV_TOTAL_CAP ? "#f87171" : evUsed > 400 ? "#facc15" : "#4ade80",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CompactPokemonRow({
  pokemon, isInTeam, teamFull, onAdd, onRemove,
}: {
  pokemon: Pokemon;
  isInTeam: boolean;
  teamFull: boolean;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const bst = Object.values(pokemon.baseStats).reduce((s, v) => s + v, 0);
  const tier = pokemon.tier;
  return (
    <div className={`flex items-center gap-2 px-2 py-1.5 border-b border-border/30 hover:bg-muted/30 transition-colors group
      ${isInTeam ? "bg-primary/5" : ""}`}
    >
      <img src={pokemon.spriteUrl} alt={pokemon.name} className="w-8 h-8 object-contain shrink-0"
        style={{ imageRendering: "pixelated" }}
        onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-foreground truncate">{pokemon.name}</span>
          <span className="text-[9px] px-1 py-0 rounded font-bold shrink-0" style={{ color: TIER_COLORS[tier] ?? "#888", background: `${TIER_COLORS[tier] ?? "#888"}20` }}>
            {tier}
          </span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          {pokemon.types.map(t => <TypeBadge key={t} type={t} size="xs" />)}
          <span className="text-[9px] text-muted-foreground ml-1">BST {bst}</span>
        </div>
      </div>
      <div className="hidden group-hover:flex items-center gap-3 text-[9px] text-muted-foreground shrink-0">
        {Object.entries(pokemon.baseStats).map(([k, v]) => (
          <span key={k} className="font-mono"><span className="text-muted-foreground/60">{STAT_LABELS[k as StatKey]}</span> {v}</span>
        ))}
      </div>
      <button
        onClick={isInTeam ? onRemove : onAdd}
        disabled={!isInTeam && teamFull}
        className={`shrink-0 w-6 h-6 rounded flex items-center justify-center text-sm transition-colors cursor-pointer
          ${isInTeam
            ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
            : teamFull
              ? "bg-muted/20 text-muted-foreground/30 cursor-not-allowed"
              : "bg-primary/20 text-primary hover:bg-primary/30"
          }`}
        title={isInTeam ? "Remover" : teamFull ? "Time cheio" : "Adicionar"}
      >
        {isInTeam ? "✕" : "+"}
      </button>
    </div>
  );
}

function TeamSlotButton({
  pokemon, index, isSelected, onClick,
}: { pokemon: EditedPokemon | null; index: number; isSelected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg border transition-all cursor-pointer min-w-[52px]
        ${isSelected
          ? "border-primary bg-primary/15 shadow-sm shadow-primary/30"
          : pokemon
            ? "border-border bg-card/80 hover:border-primary/40 hover:bg-card"
            : "border-dashed border-border/40 bg-muted/10 hover:border-border/60"
        }`}
      title={pokemon ? pokemon.nickname || pokemon.name : `Slot ${index + 1}`}
    >
      {pokemon ? (
        <>
          <img src={pokemon.spriteUrl} alt={pokemon.name}
            className="w-8 h-8 object-contain"
            style={{ imageRendering: "pixelated" }}
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
          <span className="text-[9px] text-foreground font-semibold truncate max-w-[48px] text-center leading-tight">
            {pokemon.nickname || pokemon.name}
          </span>
        </>
      ) : (
        <div className="w-8 h-8 flex items-center justify-center text-muted-foreground/30 text-lg">
          {index + 1}
        </div>
      )}
    </button>
  );
}

interface TeamBuilderProps {
  onStartBattle: (playerTeam: Pokemon[], opponentTeam: Pokemon[]) => void;
  onBack: () => void;
  savedTeams?: SavedTeam[];
  currentUser?: string | null;
  onSaveTeam?: (team: SavedTeam) => void;
  purpose?: "battle" | "manage";
  showOpponentSelector?: boolean;
}

export function TeamBuilder({ onStartBattle, onBack, savedTeams = [], currentUser = null, onSaveTeam, purpose = "battle", showOpponentSelector = false }: TeamBuilderProps) {
  const [mode, setMode] = useState<"player" | "opponent">("player");
  const [playerTeam, setPlayerTeam] = useState<(EditedPokemon | null)[]>([null, null, null, null, null, null]);
  const [opponentTeam, setOpponentTeam] = useState<(EditedPokemon | null)[]>([null, null, null, null, null, null]);
  const [selectedSlot, setSelectedSlot] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState<BattleFormat>("Uber");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [teamName, setTeamName] = useState("Untitled Team");
  const [loadedTeamId, setLoadedTeamId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState("");

  const activeTeam = mode === "player" ? playerTeam : opponentTeam;
  const setActiveTeam = mode === "player" ? setPlayerTeam : setOpponentTeam;
  const selectedPokemon = activeTeam[selectedSlot] ?? null;

  const allTypes = useMemo(() => {
    const t = new Set<string>();
    POKEMON_ROSTER.forEach(p => p.types.forEach(x => t.add(x)));
    return ["All", ...Array.from(t).sort()];
  }, []);

  const filteredPokemon = useMemo(() => {
    return POKEMON_ROSTER.filter(p => {
      if (!isPokemonAllowedInFormat(p, formatFilter)) return false;
      if (typeFilter !== "All" && !p.types.includes(typeFilter as any)) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    }).sort((a, b) => {
      const ta = BATTLE_FORMATS.indexOf(a.tier);
      const tb = BATTLE_FORMATS.indexOf(b.tier);
      if (ta !== tb) return ta - tb;
      return a.pokedexId - b.pokedexId;
    });
  }, [formatFilter, typeFilter, searchQuery]);

  const addToSlot = useCallback((pokemon: Pokemon) => {
    const freeSlot = activeTeam.findIndex(s => s === null);
    if (freeSlot === -1) return;
    const next = [...activeTeam];
    next[freeSlot] = makeEdited(pokemon);
    setActiveTeam(next as typeof activeTeam);
    setSelectedSlot(freeSlot);
  }, [activeTeam, setActiveTeam]);

  const removeFromSlot = useCallback((index: number) => {
    const next = [...activeTeam];
    next[index] = null;
    setActiveTeam(next as typeof activeTeam);
    if (selectedSlot === index) {
      const nextFilled = next.findIndex(s => s !== null);
      setSelectedSlot(nextFilled === -1 ? 0 : nextFilled);
    }
  }, [activeTeam, setActiveTeam, selectedSlot]);

  const updateSlot = useCallback((index: number, pokemon: EditedPokemon) => {
    const next = [...activeTeam];
    next[index] = pokemon;
    setActiveTeam(next as typeof activeTeam);
  }, [activeTeam, setActiveTeam]);

  const teamFull = activeTeam.filter(Boolean).length >= 6;

  const playerPokemon = playerTeam.filter(Boolean) as EditedPokemon[];
  const opponentPokemon = opponentTeam.filter(Boolean) as EditedPokemon[];
  const canBattle = playerPokemon.length > 0 && opponentPokemon.length > 0;

  function fillTeamSlots(team: Pokemon[]): (EditedPokemon | null)[] {
    return [...team.map(makeEdited), null, null, null, null, null, null].slice(0, 6);
  }

  function loadSavedTeam(team: SavedTeam) {
    setActiveTeam(fillTeamSlots(team.pokemon) as typeof activeTeam);
    setTeamName(team.name);
    setLoadedTeamId(team.id);
    setSelectedSlot(0);
    setSaveStatus(`Time "${team.name}" carregado.`);
  }

  function saveActiveTeam() {
    const pokemon = activeTeam.filter(Boolean) as EditedPokemon[];
    if (!pokemon.length) {
      setSaveStatus("Adicione pelo menos um Pokémon antes de salvar.");
      return;
    }
    if (!currentUser || !onSaveTeam) {
      setSaveStatus("Faça login ou crie uma conta para salvar times.");
      return;
    }
    const now = Date.now();
    const team: SavedTeam = {
      id: loadedTeamId ?? `team-${now}`,
      name: teamName.trim() || "Untitled Team",
      pokemon,
      createdAt: now,
      updatedAt: now,
    };
    onSaveTeam(team);
    setLoadedTeamId(team.id);
    setSaveStatus(`Time "${team.name}" salvo na conta ${currentUser}.`);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col" style={{ maxHeight: "100vh" }}>
      {/* ── Header ────────────────────────────────────────── */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-3 py-2 flex items-center gap-2 shrink-0">
        <button onClick={onBack}
          className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-muted transition-colors cursor-pointer shrink-0">
          ← Voltar
        </button>
        <span className="font-bold text-primary text-sm shrink-0">⚡ {purpose === "manage" ? "Team Builder" : "Selecionar Times"}</span>

        {/* Mode toggle */}
        <div className="flex rounded-lg overflow-hidden border border-border text-xs font-semibold ml-2">
          <button onClick={() => setMode("player")}
            className={`px-3 py-1.5 transition-colors cursor-pointer ${mode === "player" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            Seu Time ({playerPokemon.length}/6)
          </button>
          {showOpponentSelector && (
            <button onClick={() => setMode("opponent")}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${mode === "opponent" ? "bg-red-600 text-white" : "text-muted-foreground hover:text-foreground"}`}>
              Oponente ({opponentPokemon.length}/6)
            </button>
          )}
        </div>

        <div className="ml-2 flex items-center gap-1">
          <input
            value={teamName}
            onChange={e => setTeamName(e.target.value)}
            className="w-36 rounded border border-border bg-muted/40 px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Nome do time"
          />
          <button
            onClick={saveActiveTeam}
            className="rounded bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            Salvar
          </button>
        </div>

        {savedTeams.length > 0 && (
          <select
            value=""
            onChange={e => {
              const team = savedTeams.find(saved => saved.id === e.target.value);
              if (team) loadSavedTeam(team);
            }}
            className="ml-1 max-w-44 rounded border border-border bg-muted/40 px-2 py-1.5 text-xs text-foreground focus:outline-none cursor-pointer"
          >
            <option value="">Carregar time salvo</option>
            {savedTeams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
          </select>
        )}

        {/* Team slots */}
        <div className="flex items-center gap-1 ml-2">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <TeamSlotButton
              key={i} index={i}
              pokemon={activeTeam[i] ?? null}
              isSelected={selectedSlot === i}
              onClick={() => setSelectedSlot(i)}
            />
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          {saveStatus && <span className="hidden xl:block max-w-60 truncate text-[10px] text-muted-foreground">{saveStatus}</span>}
          {purpose === "battle" && (
            <button
              onClick={() => canBattle && onStartBattle(playerPokemon, opponentPokemon)}
              disabled={!canBattle}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all
                ${canBattle ? "bg-primary text-primary-foreground hover:brightness-110 cursor-pointer shadow-lg shadow-primary/30" : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"}`}>
              ⚔️ Batalhar!
            </button>
          )}
        </div>
      </header>

      {/* ── Body ──────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Pokémon browser */}
        <div className="w-[340px] shrink-0 border-r border-border flex flex-col overflow-hidden">
          {/* Filters */}
          <div className="p-2 border-b border-border bg-card/40 space-y-1.5">
            <input
              type="search" placeholder="Buscar Pokémon..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full text-sm bg-muted border border-border rounded px-2 py-1.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <div className="flex gap-1 flex-wrap">
              {BATTLE_FORMATS.map(t => (
                <button key={t} onClick={() => setFormatFilter(t)}
                  className={`text-[10px] px-2 py-0.5 rounded font-bold border transition-all cursor-pointer
                    ${formatFilter === t
                      ? "border-current"
                      : "border-border text-muted-foreground hover:text-foreground"}`}
                  style={formatFilter === t ? { color: TIER_COLORS[t], background: `${TIER_COLORS[t]}20` } : {}}
                  title={t === "Uber" ? "Permite Ubers, OU e UU" : t === "OU" ? "Permite OU e UU" : "Permite apenas UU"}
                >{FORMAT_LABELS[t]}</button>
              ))}
            </div>
            <div className="flex gap-1 flex-wrap">
              {allTypes.map(t => (
                <button key={t} onClick={() => setTypeFilter(t)}
                  className={`text-[9px] px-1.5 py-0.5 rounded border cursor-pointer transition-all
                    ${typeFilter === t
                      ? "bg-primary/20 border-primary text-primary"
                      : "border-border text-muted-foreground hover:text-foreground"}`}
                >{t}</button>
              ))}
            </div>
            <div className="text-[10px] text-muted-foreground">
              {filteredPokemon.length} Pokémon no formato {FORMAT_LABELS[formatFilter]}
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {filteredPokemon.map(p => (
              <CompactPokemonRow
                key={p.id} pokemon={p}
                isInTeam={activeTeam.some(s => s?.id === p.id)}
                teamFull={teamFull}
                onAdd={() => addToSlot(p)}
                onRemove={() => {
                  const idx = activeTeam.findIndex(s => s?.id === p.id);
                  if (idx !== -1) removeFromSlot(idx);
                }}
              />
            ))}
          </div>
        </div>

        {/* Right: Editor */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {selectedPokemon ? (
            <PokemonEditor
              pokemon={selectedPokemon}
              onUpdate={p => updateSlot(selectedSlot, p)}
              onRemove={() => removeFromSlot(selectedSlot)}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
              <div className="text-5xl mb-4">🎯</div>
              <div className="text-lg font-semibold mb-2">
                {activeTeam.some(Boolean) ? "Selecione um slot para editar" : "Adicione um Pokémon ao time"}
              </div>
              <div className="text-sm text-muted-foreground/60 max-w-xs">
                Clique em um Pokémon na lista à esquerda para adicionar ao time, então clique no slot para editar EVs, IVs, itens e golpes.
              </div>
              {teamFull && (
                <div className="mt-4 text-xs text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 rounded-lg px-4 py-2">
                  Time cheio! Remova um Pokémon para adicionar outro.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
