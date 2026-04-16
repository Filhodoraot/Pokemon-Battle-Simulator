import { useMemo, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TeamBuilder, type SavedTeam } from "./pages/TeamBuilder";
import { BattleArena } from "./pages/BattleArena";
import { OnlineLobby } from "./pages/OnlineLobby";
import type { Pokemon } from "./data/types";

const queryClient = new QueryClient();
const USERS_KEY = "pokemon-battle-users";
const SESSION_KEY = "pokemon-battle-current-user";

type Screen = "home" | "team-manager" | "cpu-builder" | "local-builder" | "battle" | "online";
type AuthMode = "login" | "create";

interface StoredUser {
  username: string;
  password: string;
  teams: SavedTeam[];
}

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function AppContent() {
  const [screen, setScreen] = useState<Screen>("home");
  const [playerPokemon, setPlayerPokemon] = useState<Pokemon | null>(null);
  const [opponentPokemon, setOpponentPokemon] = useState<Pokemon | null>(null);
  const [playerTeam, setPlayerTeam] = useState<Pokemon[]>([]);
  const [opponentTeam, setOpponentTeam] = useState<Pokemon[]>([]);
  const [battleMode, setBattleMode] = useState<"cpu" | "local">("cpu");
  const [users, setUsers] = useState<StoredUser[]>(loadUsers);
  const [currentUser, setCurrentUser] = useState<string | null>(() => localStorage.getItem(SESSION_KEY));
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);

  const activeUser = useMemo(() => users.find(user => user.username === currentUser) ?? null, [users, currentUser]);

  function persistUsers(nextUsers: StoredUser[]) {
    setUsers(nextUsers);
    saveUsers(nextUsers);
  }

  function handleAuth(mode: AuthMode, username: string, password: string): string | null {
    const name = username.trim();
    if (!name || !password) return "Digite nome de usuário e senha.";

    if (mode === "create") {
      if (users.some(user => user.username.toLowerCase() === name.toLowerCase())) {
        return "Esse usuário já existe.";
      }
      const nextUsers = [...users, { username: name, password, teams: [] }];
      persistUsers(nextUsers);
      setCurrentUser(name);
      localStorage.setItem(SESSION_KEY, name);
      setAuthMode(null);
      return null;
    }

    const user = users.find(item => item.username === name && item.password === password);
    if (!user) return "Nome ou senha incorretos.";
    setCurrentUser(user.username);
    localStorage.setItem(SESSION_KEY, user.username);
    setAuthMode(null);
    return null;
  }

  function handleLogout() {
    setCurrentUser(null);
    localStorage.removeItem(SESSION_KEY);
  }

  function handleSaveTeam(team: SavedTeam) {
    if (!currentUser) {
      setAuthMode("login");
      return;
    }
    const nextUsers = users.map(user => {
      if (user.username !== currentUser) return user;
      const existingIndex = user.teams.findIndex(saved => saved.id === team.id);
      const teams = existingIndex >= 0
        ? user.teams.map(saved => saved.id === team.id ? team : saved)
        : [...user.teams, team];
      return { ...user, teams };
    });
    persistUsers(nextUsers);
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

  if (screen === "team-manager") {
    return (
      <TeamBuilder
        purpose="manage"
        currentUser={currentUser}
        savedTeams={activeUser?.teams ?? []}
        onSaveTeam={handleSaveTeam}
        onStartBattle={(pTeam, oTeam) => handleTeamBattleStart(pTeam, oTeam, "cpu")}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "cpu-builder") {
    return (
      <TeamBuilder
        purpose="battle"
        showOpponentSelector
        currentUser={currentUser}
        savedTeams={activeUser?.teams ?? []}
        onSaveTeam={handleSaveTeam}
        onStartBattle={(pTeam, oTeam) => handleTeamBattleStart(pTeam, oTeam, "cpu")}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "local-builder") {
    return (
      <TeamBuilder
        purpose="battle"
        currentUser={currentUser}
        savedTeams={activeUser?.teams ?? []}
        onSaveTeam={handleSaveTeam}
        onStartBattle={(pTeam, oTeam) => handleTeamBattleStart(pTeam, oTeam, "local")}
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

  return (
    <>
      <HomeScreen
        currentUser={currentUser}
        onLogin={() => setAuthMode("login")}
        onCreateAccount={() => setAuthMode("create")}
        onLogout={handleLogout}
        onTeamBuilder={() => setScreen("team-manager")}
        onCpu={() => setScreen("cpu-builder")}
        onLocal={() => setScreen("local-builder")}
        onOnline={() => setScreen("online")}
      />
      {authMode && <AuthModal mode={authMode} onClose={() => setAuthMode(null)} onSubmit={handleAuth} />}
    </>
  );
}

function HomeScreen({ currentUser, onLogin, onCreateAccount, onLogout, onTeamBuilder, onCpu, onLocal, onOnline }: {
  currentUser: string | null;
  onLogin: () => void;
  onCreateAccount: () => void;
  onLogout: () => void;
  onTeamBuilder: () => void;
  onCpu: () => void;
  onLocal: () => void;
  onOnline: () => void;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-primary tracking-tight">⚡ Pokemon Battle Simulator</span>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Gen I–VIII</span>
          </div>
          <div className="flex items-center gap-2">
            {currentUser ? (
              <>
                <span className="text-sm text-muted-foreground">Conta: <span className="text-foreground font-semibold">{currentUser}</span></span>
                <button onClick={onLogout} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer">
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={onLogin} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer" data-testid="btn-login">
                  Login
                </button>
                <button onClick={onCreateAccount} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer" data-testid="btn-create-account">
                  Create account
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full text-center space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-3 tracking-tight">Pokemon Battle</h1>
            <p className="text-muted-foreground text-lg">Monte seus times, salve na conta e batalhe com mecânicas reais</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button onClick={onCpu} className="group rounded-2xl border border-primary/30 bg-primary/10 p-6 text-left hover:bg-primary/15 hover:border-primary/50 transition-all cursor-pointer" data-testid="btn-cpu-battle">
              <div className="text-3xl mb-3">⚔️</div>
              <div className="font-bold text-lg text-foreground mb-1">1v1 CPU</div>
              <div className="text-sm text-muted-foreground mb-3">Monte ou carregue um time e batalhe contra a CPU com até 6 Pokémon.</div>
              <div className="flex flex-wrap gap-1.5">
                <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-semibold">Uber</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-semibold">OU</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 font-semibold">UU</span>
              </div>
            </button>

            <button onClick={onTeamBuilder} className="group rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-left hover:bg-emerald-500/15 hover:border-emerald-500/50 transition-all cursor-pointer" data-testid="btn-team-builder">
              <div className="text-3xl mb-3">📦</div>
              <div className="font-bold text-lg text-foreground mb-1">Team Builder</div>
              <div className="text-sm text-muted-foreground mb-3">Crie, edite e salve times na sua conta como no Pokémon Showdown.</div>
              <div className="text-xs text-emerald-300/80">Times salvos por usuário</div>
            </button>

            <button onClick={onLocal} className="group rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6 text-left hover:bg-purple-500/15 hover:border-purple-500/50 transition-all cursor-pointer" data-testid="btn-local-battle">
              <div className="text-3xl mb-3">🎮</div>
              <div className="font-bold text-lg text-foreground mb-1">1v1 Local</div>
              <div className="text-sm text-muted-foreground mb-3">Dois jogadores no mesmo PC, com tela dividida e times completos de 6.</div>
              <div className="text-xs text-purple-300/80">Jogador 1 vs Jogador 2</div>
            </button>

            <button onClick={onOnline} className="group rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6 text-left hover:bg-cyan-500/15 hover:border-cyan-500/50 transition-all cursor-pointer" data-testid="btn-online">
              <div className="text-3xl mb-3">🌐</div>
              <div className="font-bold text-lg text-foreground mb-1">Jogar Online</div>
              <div className="text-sm text-muted-foreground mb-3">Crie uma sala e batalhe com amigos em tempo real via código.</div>
              <div className="text-xs text-cyan-400/80">Tempo real • Código de sala</div>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "Pokémon", value: "862+" },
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

function AuthModal({ mode, onClose, onSubmit }: { mode: AuthMode; onClose: () => void; onSubmit: (mode: AuthMode, username: string, password: string) => string | null }) {
  const [username, setUsername] = useState(mode === "login" ? "Filhodorato" : "");
  const [password, setPassword] = useState(mode === "login" ? "1234" : "");
  const [error, setError] = useState("");

  function submit() {
    const result = onSubmit(mode, username, password);
    setError(result ?? "");
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">{mode === "login" ? "Login" : "Create account"}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground cursor-pointer">✕</button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs uppercase tracking-wide text-muted-foreground block mb-1">Nome de usuário</label>
            <input value={username} onChange={event => setUsername(event.target.value)} className="w-full rounded-lg border border-border bg-muted px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Filhodorato" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wide text-muted-foreground block mb-1">Senha</label>
            <input type="password" value={password} onChange={event => setPassword(event.target.value)} onKeyDown={event => event.key === "Enter" && submit()} className="w-full rounded-lg border border-border bg-muted px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="1234" />
          </div>
          {error && <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</div>}
          <button onClick={submit} className="w-full rounded-lg bg-primary py-2.5 font-bold text-primary-foreground hover:opacity-90 cursor-pointer">
            {mode === "login" ? "Entrar" : "Criar conta"}
          </button>
          <p className="text-xs text-muted-foreground text-center">As contas e times ficam salvos localmente neste navegador.</p>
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
