import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TeamSelect } from "./pages/TeamSelect";
import { TeamBuilder } from "./pages/TeamBuilder";
import { BattleArena } from "./pages/BattleArena";
import { OnlineLobby } from "./pages/OnlineLobby";
import type { Pokemon } from "./data/types";

const queryClient = new QueryClient();

type Screen = "home" | "team-builder" | "local-builder" | "quick-battle" | "battle" | "online";

function AppContent() {
  const [screen, setScreen] = useState<Screen>("home");
  const [playerPokemon, setPlayerPokemon] = useState<Pokemon | null>(null);
  const [opponentPokemon, setOpponentPokemon] = useState<Pokemon | null>(null);
  const [playerTeam, setPlayerTeam] = useState<Pokemon[]>([]);
  const [opponentTeam, setOpponentTeam] = useState<Pokemon[]>([]);
  const [battleMode, setBattleMode] = useState<"cpu" | "local">("cpu");

  function handleQuickBattleStart(player: Pokemon, opponent: Pokemon) {
    setPlayerTeam([player]);
    setOpponentTeam([opponent]);
    setPlayerPokemon(player);
    setOpponentPokemon(opponent);
    setBattleMode("cpu");
    setScreen("battle");
  }

  function handleTeamBattleStart(pTeam: Pokemon[], oTeam: Pokemon[], mode: "cpu" | "local" = "cpu") {
    setPlayerTeam(pTeam);
    setOpponentTeam(oTeam);
    setPlayerPokemon(pTeam[0]);
    setOpponentPokemon(oTeam[0]);
    setBattleMode(mode);
    setScreen("battle");
  }

  function handleReset() {
    setScreen("home");
    setPlayerPokemon(null);
    setOpponentPokemon(null);
  }

  if (screen === "battle" && playerPokemon && opponentPokemon) {
    return (
      <BattleArena
        playerPokemon={playerPokemon}
        opponentPokemon={opponentPokemon}
        playerTeam={playerTeam.length ? playerTeam : [playerPokemon]}
        opponentTeam={opponentTeam.length ? opponentTeam : [opponentPokemon]}
        mode={battleMode}
        onReset={handleReset}
      />
    );
  }

  if (screen === "team-builder") {
    return (
      <TeamBuilder
        onStartBattle={(pTeam, oTeam) => handleTeamBattleStart(pTeam, oTeam, "cpu")}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "local-builder") {
    return (
      <TeamBuilder
        onStartBattle={(pTeam, oTeam) => handleTeamBattleStart(pTeam, oTeam, "local")}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "quick-battle") {
    return (
      <TeamSelect
        onStart={handleQuickBattleStart}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "online") {
    return (
      <OnlineLobby
        onBack={() => setScreen("home")}
        onBattleStart={(_socket, _code, _isHost, myPokemon, oppPokemon) => {
          setPlayerPokemon(myPokemon);
          setOpponentPokemon(oppPokemon);
          setPlayerTeam([myPokemon]);
          setOpponentTeam([oppPokemon]);
          setBattleMode("cpu");
          setScreen("battle");
        }}
      />
    );
  }

  return <HomeScreen onTeamBuilder={() => setScreen("team-builder")} onLocal={() => setScreen("local-builder")} onQuickBattle={() => setScreen("quick-battle")} onOnline={() => setScreen("online")} />;
}

function HomeScreen({ onTeamBuilder, onLocal, onQuickBattle, onOnline }: { onTeamBuilder: () => void; onLocal: () => void; onQuickBattle: () => void; onOnline: () => void }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-primary tracking-tight">⚡ Pokemon Battle Simulator</span>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Gen I–VIII</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer"
              data-testid="btn-login"
            >
              Login
            </button>
            <button
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer"
              data-testid="btn-create-account"
            >
              Create account
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-3xl w-full text-center space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-3 tracking-tight">Pokemon Battle</h1>
            <p className="text-muted-foreground text-lg">Monte seu time, escolha seus golpes e batalhe com mecânicas reais</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={onTeamBuilder}
              className="group rounded-2xl border border-primary/30 bg-primary/10 p-6 text-left hover:bg-primary/15 hover:border-primary/50 transition-all cursor-pointer"
              data-testid="btn-team-builder"
            >
              <div className="text-3xl mb-3">🏗️</div>
              <div className="font-bold text-lg text-foreground mb-1">Team Builder</div>
              <div className="text-sm text-muted-foreground mb-3">Monte times de 6 com EVs, IVs, itens, Tera Type e trocas durante a partida.</div>
              <div className="flex flex-wrap gap-1.5">
                <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-semibold">Uber</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-semibold">OU</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 font-semibold">UU</span>
              </div>
            </button>

            <button
              onClick={onLocal}
              className="group rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6 text-left hover:bg-purple-500/15 hover:border-purple-500/50 transition-all cursor-pointer"
              data-testid="btn-local-battle"
            >
              <div className="text-3xl mb-3">🎮</div>
              <div className="font-bold text-lg text-foreground mb-1">1v1 Local</div>
              <div className="text-sm text-muted-foreground mb-3">Dois jogadores no mesmo PC, com tela dividida e times completos de 6.</div>
              <div className="text-xs text-purple-300/80">Jogador 1 vs Jogador 2</div>
            </button>

            <button
              onClick={onQuickBattle}
              className="group rounded-2xl border border-border bg-card/60 p-6 text-left hover:bg-card/80 hover:border-border/80 transition-all cursor-pointer"
              data-testid="btn-quick-battle"
            >
              <div className="text-3xl mb-3">⚔️</div>
              <div className="font-bold text-lg text-foreground mb-1">Batalha Rápida</div>
              <div className="text-sm text-muted-foreground mb-3">Escolha 1 Pokémon por lado e entre na batalha imediatamente contra a CPU.</div>
              <div className="text-xs text-muted-foreground/60">Todos os tiers • Início instantâneo</div>
            </button>

            <button
              onClick={onOnline}
              className="group rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6 text-left hover:bg-cyan-500/15 hover:border-cyan-500/50 transition-all cursor-pointer"
              data-testid="btn-online"
            >
              <div className="text-3xl mb-3">🌐</div>
              <div className="font-bold text-lg text-foreground mb-1">Jogar Online</div>
              <div className="text-sm text-muted-foreground mb-3">Crie uma sala e batalhe com amigos em tempo real via código.</div>
              <div className="text-xs text-cyan-400/80">Tempo real • Código de sala</div>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "Pokémon", value: "860+" },
              { label: "Golpes", value: "900+" },
              { label: "Tipos", value: "18" },
            ].map(stat => (
              <div key={stat.label} className="rounded-xl bg-card/40 border border-border p-3">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
