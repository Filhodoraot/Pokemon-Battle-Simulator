import { useState } from "react";
import type { BattleLogEntry, BattlePokemon, BattleState, Pokemon } from "../data/types";
import { createBattlePokemon, executeTurn, getOpponentMove, initBattle } from "../engine/battleEngine";
import { PokemonInfo } from "../components/PokemonInfo";
import { MoveButton } from "../components/MoveButton";
import { BattleLog } from "../components/BattleLog";
import { HPBar } from "../components/HPBar";

interface BattleArenaProps {
  playerPokemon: Pokemon;
  opponentPokemon: Pokemon;
  playerTeam?: Pokemon[];
  opponentTeam?: Pokemon[];
  mode?: "cpu" | "local";
  onReset: () => void;
}

type BattleAction =
  | { type: "move"; moveIndex: number; tera: boolean }
  | { type: "switch"; targetIndex: number };

function makeBattleTeam(team: Pokemon[] | undefined, fallback: Pokemon): BattlePokemon[] {
  const source = team && team.length > 0 ? team : [fallback];
  return source.map((pokemon) => createBattlePokemon(pokemon));
}

function hasBackup(team: BattlePokemon[], activeIndex: number): boolean {
  return team.some((pokemon, index) => index !== activeIndex && pokemon.currentHp > 0);
}

function firstHealthyIndex(team: BattlePokemon[], activeIndex: number): number {
  return team.findIndex((pokemon, index) => index !== activeIndex && pokemon.currentHp > 0);
}

function makeSideLog(message: string): BattleLogEntry {
  return { id: Date.now() + Math.floor(Math.random() * 100000), message, type: "info" };
}

function TeamHoverCard({ pokemon, side }: { pokemon: BattlePokemon; side: "player" | "opponent" }) {
  const isPlayer = side === "player";
  const item = pokemon.item && pokemon.item !== "none" ? pokemon.item : "Sem item";
  const speedMin = Math.floor(((2 * pokemon.baseStats.speed) * pokemon.level / 100) + 5);
  const speedMax = Math.floor(Math.floor(((2 * pokemon.baseStats.speed + 31 + Math.floor(252 / 4)) * pokemon.level / 100) + 5) * 1.1);

  return (
    <div className="pointer-events-none absolute left-full top-0 z-50 ml-2 hidden w-64 rounded-xl border border-border bg-card p-3 shadow-2xl group-hover:block">
      <div className="font-bold text-xs text-foreground mb-2">{pokemon.name}</div>
      <div className="space-y-1 text-xs text-muted-foreground">
        <div><span className="inline-block w-20 text-muted-foreground/70">Tipo</span><span className="text-foreground">{pokemon.types.join(" / ")}</span></div>
        {isPlayer ? (
          <>
            <div><span className="inline-block w-20 text-muted-foreground/70">Item</span><span className="text-foreground">{item}</span></div>
            <div><span className="inline-block w-20 text-muted-foreground/70">Habilidade</span><span className="text-foreground">{pokemon.ability ?? "Não informada"}</span></div>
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
  );
}

function TeamPanel({
  title,
  team,
  activeIndex,
  canSwitch,
  onSwitch,
  side,
}: {
  title: string;
  team: BattlePokemon[];
  activeIndex: number;
  canSwitch: boolean;
  onSwitch: (index: number) => void;
  side: "player" | "opponent";
}) {
  return (
    <div className="rounded-2xl border border-border bg-card/70 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-2">{title}</div>
      <div className="space-y-2">
        {team.map((pokemon, index) => {
          const fainted = pokemon.currentHp <= 0;
          const active = index === activeIndex;
          return (
            <button
              key={`${pokemon.id}-${index}`}
              onClick={() => onSwitch(index)}
              disabled={!canSwitch || active || fainted}
              className={`group relative w-full text-left rounded-xl border p-2 transition-colors ${
                active
                  ? "border-primary bg-primary/15"
                  : fainted
                    ? "border-border/40 bg-muted/10 opacity-45 cursor-not-allowed"
                    : canSwitch
                      ? "border-border bg-muted/20 hover:bg-muted/40 cursor-pointer"
                      : "border-border bg-muted/10"
              }`}
            >
              <div className="flex items-center gap-2">
                <img
                  src={pokemon.spriteUrl}
                  alt={pokemon.name}
                  className="w-9 h-9 object-contain shrink-0"
                  style={{ imageRendering: "pixelated" }}
                  onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground truncate">{pokemon.name}</span>
                    {active && <span className="text-[9px] text-primary font-bold">ATIVO</span>}
                    {fainted && <span className="text-[9px] text-red-400 font-bold">KO</span>}
                  </div>
                  <HPBar current={pokemon.currentHp} max={pokemon.maxHp} />
                </div>
              </div>
              <TeamHoverCard pokemon={pokemon} side={side} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ActionPanel({
  label,
  pokemon,
  team,
  activeIndex,
  teraUsed,
  pending,
  disabled,
  onMove,
  onSwitch,
}: {
  label: string;
  pokemon: BattlePokemon;
  team: BattlePokemon[];
  activeIndex: number;
  teraUsed: boolean;
  pending: BattleAction | null;
  disabled: boolean;
  onMove: (moveIndex: number, tera: boolean) => void;
  onSwitch: (index: number) => void;
}) {
  const [teraSelected, setTeraSelected] = useState(false);
  const forcedSwitch = pokemon.currentHp <= 0 && hasBackup(team, activeIndex);
  const canAct = !disabled && !pending;

  return (
    <div className="bg-card/80 border border-border rounded-2xl p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</div>
          <div className="text-sm font-bold text-foreground">{forcedSwitch ? "Escolha o próximo Pokémon" : `O que ${pokemon.name} vai fazer?`}</div>
        </div>
        {pending ? (
          <span className="text-xs px-2 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/30">Pronto</span>
        ) : !forcedSwitch ? (
          <button
            onClick={() => setTeraSelected(selected => !selected)}
            disabled={teraUsed || disabled}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              teraSelected
                ? "bg-cyan-400/20 border-cyan-300 text-cyan-200"
                : teraUsed
                  ? "bg-muted/20 border-border text-muted-foreground/40 cursor-not-allowed"
                  : "bg-primary/10 border-primary/40 text-primary hover:bg-primary/20 cursor-pointer"
            }`}
          >
            {teraUsed ? "Tera usado" : `Tera ${pokemon.teraType}`}
          </button>
        ) : null}
      </div>

      {forcedSwitch ? (
        <div className="grid grid-cols-2 gap-2">
          {team.map((member, index) => (
            <button
              key={`${member.id}-force-${index}`}
              onClick={() => onSwitch(index)}
              disabled={!canAct || index === activeIndex || member.currentHp <= 0}
              className="rounded-xl border border-border bg-muted/30 p-2 text-left disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted/50 cursor-pointer"
            >
              <div className="text-xs font-semibold text-foreground truncate">{member.name}</div>
              <div className="text-[10px] text-muted-foreground">HP {member.currentHp}/{member.maxHp}</div>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2">
            {pokemon.currentMoves.map((move, i) => (
              <MoveButton
                key={`${move.id}-${i}`}
                move={move}
                index={i}
                disabled={!canAct || pokemon.currentHp <= 0}
                onClick={() => {
                  onMove(i, teraSelected && !teraUsed);
                  setTeraSelected(false);
                }}
              />
            ))}
          </div>
          {team.length > 1 && (
            <div className="mt-3 pt-3 border-t border-border/50">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-2">Trocar Pokémon (gasta o turno)</div>
              <div className="grid grid-cols-3 gap-2">
                {team.map((member, index) => (
                  <button
                    key={`${member.id}-switch-${index}`}
                    onClick={() => onSwitch(index)}
                    disabled={!canAct || index === activeIndex || member.currentHp <= 0}
                    className="rounded-lg border border-border bg-muted/20 px-2 py-1.5 text-[10px] text-foreground disabled:opacity-35 disabled:cursor-not-allowed hover:bg-muted/40 cursor-pointer truncate"
                  >
                    {member.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function BattleArena({
  playerPokemon,
  opponentPokemon,
  playerTeam,
  opponentTeam,
  mode = "cpu",
  onReset,
}: BattleArenaProps) {
  const [playerBattleTeam, setPlayerBattleTeam] = useState<BattlePokemon[]>(() => makeBattleTeam(playerTeam, playerPokemon));
  const [opponentBattleTeam, setOpponentBattleTeam] = useState<BattlePokemon[]>(() => makeBattleTeam(opponentTeam, opponentPokemon));
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);
  const [activeOpponentIndex, setActiveOpponentIndex] = useState(0);
  const [state, setState] = useState<BattleState>(() => initBattle(playerPokemon, opponentPokemon));
  const [isAnimating, setIsAnimating] = useState(false);
  const [playerShaking, setPlayerShaking] = useState(false);
  const [opponentShaking, setOpponentShaking] = useState(false);
  const [pendingPlayerAction, setPendingPlayerAction] = useState<BattleAction | null>(null);
  const [pendingOpponentAction, setPendingOpponentAction] = useState<BattleAction | null>(null);

  const isGameOver = state.phase === "game_over";

  function finalizeState(newState: BattleState, playerTeamNext: BattlePokemon[], opponentTeamNext: BattlePokemon[], playerIndex: number, opponentIndex: number) {
    let finalState = newState;
    let finalOpponentIndex = opponentIndex;
    let finalPlayerTeam = [...playerTeamNext];
    let finalOpponentTeam = [...opponentTeamNext];

    finalPlayerTeam[playerIndex] = finalState.playerPokemon;
    finalOpponentTeam[opponentIndex] = finalState.opponentPokemon;

    if (mode === "cpu" && finalState.opponentPokemon.currentHp <= 0) {
      const nextOpponent = firstHealthyIndex(finalOpponentTeam, opponentIndex);
      if (nextOpponent !== -1) {
        finalOpponentIndex = nextOpponent;
        finalState = {
          ...finalState,
          opponentPokemon: finalOpponentTeam[nextOpponent],
          phase: "select_move",
          winner: null,
          log: [...finalState.log, makeSideLog(`Opponent sent out ${finalOpponentTeam[nextOpponent].name}!`)],
        };
      }
    }

    setPlayerBattleTeam(finalPlayerTeam);
    setOpponentBattleTeam(finalOpponentTeam);
    setActivePlayerIndex(playerIndex);
    setActiveOpponentIndex(finalOpponentIndex);
    setState(finalState);
  }

  function resolveActions(playerAction: BattleAction, opponentAction: BattleAction) {
    if (isAnimating || isGameOver) return;

    setIsAnimating(true);
    const prevPlayerHp = state.playerPokemon.currentHp;
    const prevOpponentHp = state.opponentPokemon.currentHp;

    setTimeout(() => {
      let playerTeamNext = [...playerBattleTeam];
      let opponentTeamNext = [...opponentBattleTeam];
      let playerIndex = activePlayerIndex;
      let opponentIndex = activeOpponentIndex;
      let workingState: BattleState = {
        ...state,
        playerPokemon: state.playerPokemon,
        opponentPokemon: state.opponentPokemon,
      };
      const extraLogs: BattleLogEntry[] = [];

      playerTeamNext[playerIndex] = workingState.playerPokemon;
      opponentTeamNext[opponentIndex] = workingState.opponentPokemon;

      if (playerAction.type === "switch") {
        playerIndex = playerAction.targetIndex;
        workingState = { ...workingState, playerPokemon: playerTeamNext[playerIndex] };
        extraLogs.push(makeSideLog(`Player switched to ${playerTeamNext[playerIndex].name}!`));
      }

      if (opponentAction.type === "switch") {
        opponentIndex = opponentAction.targetIndex;
        workingState = { ...workingState, opponentPokemon: opponentTeamNext[opponentIndex] };
        extraLogs.push(makeSideLog(`Opponent switched to ${opponentTeamNext[opponentIndex].name}!`));
      }

      if (playerAction.type === "switch" && opponentAction.type === "switch") {
        const switchedState = {
          ...workingState,
          turn: workingState.turn + 1,
          log: [...workingState.log, ...extraLogs],
          phase: "select_move" as const,
        };
        finalizeState(switchedState, playerTeamNext, opponentTeamNext, playerIndex, opponentIndex);
        setPendingPlayerAction(null);
        setPendingOpponentAction(null);
        setIsAnimating(false);
        return;
      }

      const newState = executeTurn(
        { ...workingState, log: [...workingState.log, ...extraLogs] },
        playerAction.type === "move" ? playerAction.moveIndex : -1,
        opponentAction.type === "move" ? opponentAction.moveIndex : -1,
        playerAction.type === "move" ? playerAction.tera : false,
        opponentAction.type === "move" ? opponentAction.tera : false,
        hasBackup(playerTeamNext, playerIndex),
        hasBackup(opponentTeamNext, opponentIndex)
      );

      finalizeState(newState, playerTeamNext, opponentTeamNext, playerIndex, opponentIndex);

      if (newState.opponentPokemon.currentHp < prevOpponentHp) {
        setOpponentShaking(true);
        setTimeout(() => setOpponentShaking(false), 600);
      }
      if (newState.playerPokemon.currentHp < prevPlayerHp) {
        setPlayerShaking(true);
        setTimeout(() => setPlayerShaking(false), 600);
      }

      setPendingPlayerAction(null);
      setPendingOpponentAction(null);
      setIsAnimating(false);
    }, 900);
  }

  function submitCpuAction(action: BattleAction) {
    if (state.playerPokemon.currentHp <= 0 && action.type !== "switch") return;
    const opponentAction: BattleAction = state.opponentPokemon.currentHp <= 0 && hasBackup(opponentBattleTeam, activeOpponentIndex)
      ? { type: "switch", targetIndex: firstHealthyIndex(opponentBattleTeam, activeOpponentIndex) }
      : { type: "move", moveIndex: getOpponentMove(state.opponentPokemon), tera: false };
    resolveActions(action, opponentAction);
  }

  function submitLocalAction(side: "player" | "opponent", action: BattleAction) {
    if (side === "player") {
      const nextPlayerAction = action;
      setPendingPlayerAction(nextPlayerAction);
      if (pendingOpponentAction) resolveActions(nextPlayerAction, pendingOpponentAction);
    } else {
      const nextOpponentAction = action;
      setPendingOpponentAction(nextOpponentAction);
      if (pendingPlayerAction) resolveActions(pendingPlayerAction, nextOpponentAction);
    }
  }

  function performFreeSwitch(side: "player" | "opponent", targetIndex: number) {
    if (side === "player") {
      const nextTeam = [...playerBattleTeam];
      nextTeam[activePlayerIndex] = state.playerPokemon;
      const nextState = {
        ...state,
        playerPokemon: nextTeam[targetIndex],
        phase: "select_move" as const,
        winner: null,
        log: [...state.log, makeSideLog(`Player sent out ${nextTeam[targetIndex].name}!`)],
      };
      setPlayerBattleTeam(nextTeam);
      setActivePlayerIndex(targetIndex);
      setState(nextState);
      return;
    }

    const nextTeam = [...opponentBattleTeam];
    nextTeam[activeOpponentIndex] = state.opponentPokemon;
    const nextState = {
      ...state,
      opponentPokemon: nextTeam[targetIndex],
      phase: "select_move" as const,
      winner: null,
      log: [...state.log, makeSideLog(`Opponent sent out ${nextTeam[targetIndex].name}!`)],
    };
    setOpponentBattleTeam(nextTeam);
    setActiveOpponentIndex(targetIndex);
    setState(nextState);
  }

  function submitAction(side: "player" | "opponent", action: BattleAction) {
    if (isAnimating || isGameOver) return;
    const activePokemon = side === "player" ? state.playerPokemon : state.opponentPokemon;
    if (activePokemon.currentHp <= 0 && action.type === "switch") {
      performFreeSwitch(side, action.targetIndex);
      return;
    }
    if (mode === "cpu") {
      if (side === "player") submitCpuAction(action);
      return;
    }
    submitLocalAction(side, action);
  }

  const playerCanSwitch = !isAnimating && !isGameOver && (mode === "cpu" || !pendingPlayerAction);
  const opponentCanSwitch = !isAnimating && !isGameOver && mode === "local" && !pendingOpponentAction;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold text-primary">⚡ Pokemon Battle</span>
          <span className="text-xs text-muted-foreground">Turn {state.turn}</span>
          <span className="text-xs bg-muted px-2 py-0.5 rounded-full border border-border">
            {mode === "local" ? "1v1 local" : "vs CPU"}
          </span>
          {state.weather !== "none" && (
            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/30">
              {state.weather === "sun" ? "☀️ Sunny" : state.weather === "rain" ? "🌧️ Rain" : state.weather === "sandstorm" ? "🌪️ Sandstorm" : "🌨️ Hail"}
            </span>
          )}
        </div>
        <button
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-muted cursor-pointer"
          data-testid="back-to-select"
        >
          ← Back to Selection
        </button>
      </header>

      <div className="flex-1 grid grid-cols-1 xl:grid-cols-[280px_minmax(0,1fr)_300px] gap-3 p-3 max-w-[1600px] mx-auto w-full">
        <aside className="space-y-3 order-2 xl:order-1">
          <TeamPanel title="Seu time" team={playerBattleTeam} activeIndex={activePlayerIndex} canSwitch={playerCanSwitch} side="player" onSwitch={(index) => submitAction("player", { type: "switch", targetIndex: index })} />
          <TeamPanel title="Time adversário" team={opponentBattleTeam} activeIndex={activeOpponentIndex} canSwitch={opponentCanSwitch} side="opponent" onSwitch={(index) => submitAction("opponent", { type: "switch", targetIndex: index })} />
        </aside>

        <main className="flex flex-col gap-3 order-1 xl:order-2">
          <div className="battle-field rounded-2xl border border-border overflow-hidden relative" style={{ minHeight: 320 }}>
            <div className="absolute top-3 left-3 z-10">
              <PokemonInfo pokemon={state.opponentPokemon} side="opponent" />
            </div>

            <div className="absolute top-6 right-16 z-10 flex flex-col items-center">
              {state.opponentPokemon.spriteUrl && (
                <img
                  src={state.opponentPokemon.spriteUrl}
                  alt={state.opponentPokemon.name}
                  className={`w-32 h-32 object-contain ${opponentShaking ? "sprite-shake" : "sprite-float"} ${state.opponentPokemon.currentHp === 0 ? "opacity-20 grayscale" : ""}`}
                  style={{ imageRendering: "pixelated" }}
                />
              )}
            </div>

            <div className="absolute bottom-5 left-16 z-10 flex flex-col items-center">
              {state.playerPokemon.backSpriteUrl && (
                <img
                  src={state.playerPokemon.backSpriteUrl}
                  alt={state.playerPokemon.name}
                  className={`w-40 h-40 object-contain ${playerShaking ? "sprite-shake" : "sprite-float"} ${state.playerPokemon.currentHp === 0 ? "opacity-20 grayscale" : ""}`}
                  style={{ imageRendering: "pixelated", animationDelay: "1.5s" }}
                />
              )}
            </div>

            <div className="absolute bottom-3 right-3 z-10">
              <PokemonInfo pokemon={state.playerPokemon} side="player" />
            </div>
          </div>

          {isGameOver ? (
            <div className="bg-card/80 border border-border rounded-2xl p-6 text-center">
              <div className="text-2xl font-bold mb-2">
                {state.winner === "player" ? "🏆 Você venceu!" : state.winner === "opponent" ? "💀 O adversário venceu!" : "🤝 Empate!"}
              </div>
              <div className="text-muted-foreground text-sm mb-4">A batalha durou {state.turn - 1} turno(s)</div>
              <button onClick={onReset} className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer" data-testid="play-again-button">
                Jogar de novo
              </button>
            </div>
          ) : mode === "local" ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <ActionPanel
                label="Jogador 1"
                pokemon={state.playerPokemon}
                team={playerBattleTeam}
                activeIndex={activePlayerIndex}
                teraUsed={state.playerTeraUsed}
                pending={pendingPlayerAction}
                disabled={isAnimating}
                onMove={(moveIndex, tera) => submitAction("player", { type: "move", moveIndex, tera })}
                onSwitch={(index) => submitAction("player", { type: "switch", targetIndex: index })}
              />
              <ActionPanel
                label="Jogador 2"
                pokemon={state.opponentPokemon}
                team={opponentBattleTeam}
                activeIndex={activeOpponentIndex}
                teraUsed={state.opponentTeraUsed}
                pending={pendingOpponentAction}
                disabled={isAnimating}
                onMove={(moveIndex, tera) => submitAction("opponent", { type: "move", moveIndex, tera })}
                onSwitch={(index) => submitAction("opponent", { type: "switch", targetIndex: index })}
              />
            </div>
          ) : (
            <ActionPanel
              label="Jogador"
              pokemon={state.playerPokemon}
              team={playerBattleTeam}
              activeIndex={activePlayerIndex}
              teraUsed={state.playerTeraUsed}
              pending={null}
              disabled={isAnimating}
              onMove={(moveIndex, tera) => submitAction("player", { type: "move", moveIndex, tera })}
              onSwitch={(index) => submitAction("player", { type: "switch", targetIndex: index })}
            />
          )}
        </main>

        <aside className="flex flex-col order-3">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">Battle Log</div>
          <div className="flex-1" style={{ minHeight: 260, maxHeight: 620 }}>
            <BattleLog entries={state.log} />
          </div>
        </aside>
      </div>
    </div>
  );
}
