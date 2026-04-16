import { useState, useEffect, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import type { Pokemon } from "../data/types";
import { POKEMON_ROSTER } from "../data/pokemon";
import { TypeBadge } from "../components/TypeBadge";

const BASE_URL = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";
const SOCKET_URL = BASE_URL ? `${window.location.origin}` : window.location.origin;

interface OnlineLobbyProps {
  onBack: () => void;
  onBattleStart: (socket: Socket, roomCode: string, isHost: boolean, myPokemon: Pokemon, oppPokemon: Pokemon) => void;
}

type LobbyState = "menu" | "create" | "join" | "waiting" | "select" | "ready";

export function OnlineLobby({ onBack, onBattleStart }: OnlineLobbyProps) {
  const [lobbyState, setLobbyState] = useState<LobbyState>("menu");
  const [roomCode, setRoomCode] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [playerName, setPlayerName] = useState("Jogador");
  const [isHost, setIsHost] = useState(false);
  const [oppName, setOppName] = useState("");
  const [myPokemon, setMyPokemon] = useState<Pokemon | null>(null);
  const [oppPokemon, setOppPokemon] = useState<Pokemon | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [oppReady, setOppReady] = useState(false);
  const [myReady, setMyReady] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLog, setChatLog] = useState<{ name: string; text: string; isOwn: boolean }[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const getSocket = useCallback(() => {
    if (socketRef.current) return socketRef.current;
    const s = io(SOCKET_URL, { path: `${BASE_URL}/socket.io`, transports: ["websocket", "polling"] });
    socketRef.current = s;
    return s;
  }, []);

  useEffect(() => {
    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  function setupSocketListeners(socket: Socket, host: boolean) {
    socket.on("opponent-connected", ({ guestName }: { guestName: string }) => {
      setOppName(guestName);
      setLobbyState("select");
      setStatus(`${guestName} entrou na sala!`);
    });

    socket.on("room-joined", ({ hostName }: { hostName: string }) => {
      setOppName(hostName);
      setLobbyState("select");
      setStatus(`Você entrou na sala de ${hostName}`);
    });

    socket.on("join-error", ({ message }: { message: string }) => {
      setError(message);
      setLobbyState("join");
    });

    socket.on("opponent-pokemon", ({ pokemonData }: { pokemonData: Pokemon }) => {
      setOppPokemon(pokemonData);
    });

    socket.on("opponent-ready", ({ pokemonData }: { pokemonData: Pokemon }) => {
      setOppPokemon(pokemonData);
      setOppReady(true);
    });

    socket.on("battle-start", () => {
      if (myPokemon && oppPokemon) {
        onBattleStart(socket, roomCode, host, myPokemon, oppPokemon);
      }
    });

    socket.on("opponent-disconnected", () => {
      setError("O oponente desconectou.");
      setLobbyState("menu");
    });

    socket.on("chat-message", (msg: { name: string; text: string; isOwn: boolean }) => {
      setChatLog(prev => [...prev, msg]);
    });
  }

  function handleCreate() {
    if (!playerName.trim()) { setError("Digite seu nome"); return; }
    const socket = getSocket();
    setupSocketListeners(socket, true);
    setIsHost(true);
    socket.emit("create-room", { name: playerName });
    socket.once("room-created", ({ code }: { code: string }) => {
      setRoomCode(code);
      setLobbyState("waiting");
    });
  }

  function handleJoin() {
    if (!playerName.trim()) { setError("Digite seu nome"); return; }
    if (!joinCode.trim()) { setError("Digite o código da sala"); return; }
    const socket = getSocket();
    setupSocketListeners(socket, false);
    setIsHost(false);
    socket.emit("join-room", { code: joinCode.trim(), name: playerName });
  }

  function handleSelectPokemon(pokemon: Pokemon) {
    setMyPokemon(pokemon);
    socketRef.current?.emit("pokemon-selected", { pokemonData: pokemon });
  }

  function handleReady() {
    if (!myPokemon) return;
    setMyReady(true);
    socketRef.current?.emit("battle-ready", { pokemonData: myPokemon });
  }

  useEffect(() => {
    if (myReady && oppReady && myPokemon && oppPokemon) {
      onBattleStart(socketRef.current!, roomCode, isHost, myPokemon, oppPokemon);
    }
  }, [myReady, oppReady, myPokemon, oppPokemon]);

  function sendChat() {
    if (!chatInput.trim()) return;
    socketRef.current?.emit("chat-message", { text: chatInput.trim() });
    setChatInput("");
  }

  const allPokemon = POKEMON_ROSTER;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <button onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-muted transition-colors cursor-pointer">
            ← Voltar
          </button>
          <div className="text-xl font-bold text-primary">🌐 Batalha Online</div>
          {roomCode && (
            <div className="ml-auto flex items-center gap-2 bg-muted rounded-lg px-3 py-1">
              <span className="text-xs text-muted-foreground">Código:</span>
              <span className="font-mono font-bold text-primary tracking-widest text-sm">{roomCode}</span>
              <button
                onClick={() => navigator.clipboard.writeText(roomCode)}
                className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                title="Copiar código"
              >📋</button>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {error && (
          <div className="mb-4 bg-destructive/20 border border-destructive/40 text-destructive rounded-lg px-4 py-2 text-sm flex items-center justify-between">
            {error}
            <button onClick={() => setError("")} className="cursor-pointer opacity-70 hover:opacity-100">✕</button>
          </div>
        )}

        {lobbyState === "menu" && (
          <div className="flex flex-col items-center gap-6 mt-8">
            <div className="text-center mb-4">
              <h1 className="text-3xl font-bold text-foreground mb-2">Jogar Online</h1>
              <p className="text-muted-foreground">Batalhe com amigos em tempo real</p>
            </div>
            <div className="w-full max-w-sm">
              <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1 block">Seu nome</label>
              <input
                className="w-full bg-card border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
                placeholder="Seu nome de treinador"
                maxLength={20}
              />
              <div className="flex gap-3">
                <button
                  onClick={() => { setLobbyState("create"); setTimeout(handleCreate, 100); }}
                  className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity cursor-pointer text-sm"
                >
                  🏠 Criar Sala
                </button>
                <button
                  onClick={() => setLobbyState("join")}
                  className="flex-1 bg-card border border-border text-foreground font-semibold py-3 rounded-lg hover:bg-muted transition-colors cursor-pointer text-sm"
                >
                  🚪 Entrar na Sala
                </button>
              </div>
            </div>
          </div>
        )}

        {lobbyState === "create" && (
          <div className="flex flex-col items-center gap-4 mt-8">
            <div className="text-4xl animate-spin-slow">⚡</div>
            <p className="text-muted-foreground">Criando sala...</p>
          </div>
        )}

        {lobbyState === "join" && (
          <div className="flex flex-col items-center gap-6 mt-8">
            <h1 className="text-2xl font-bold text-foreground">Entrar na Sala</h1>
            <div className="w-full max-w-xs">
              <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1 block">Código da sala</label>
              <input
                className="w-full bg-card border border-border rounded-lg px-3 py-2 text-foreground text-sm font-mono tracking-widest text-center uppercase focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                value={joinCode}
                onChange={e => setJoinCode(e.target.value.toUpperCase())}
                placeholder="ABCDEF"
                maxLength={6}
              />
              <button
                onClick={handleJoin}
                className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity cursor-pointer text-sm"
              >
                Entrar →
              </button>
            </div>
          </div>
        )}

        {lobbyState === "waiting" && (
          <div className="flex flex-col items-center gap-6 mt-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-2">Aguardando oponente...</h1>
              <p className="text-muted-foreground text-sm mb-6">Compartilhe o código abaixo com seu amigo</p>
              <div className="bg-card border border-border rounded-2xl px-10 py-8 inline-flex flex-col items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Código da sala</span>
                <span className="font-mono text-5xl font-black text-primary tracking-[0.15em]">{roomCode}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(roomCode)}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer bg-muted rounded px-2 py-1"
                >
                  📋 Copiar código
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
              Aguardando...
            </div>
          </div>
        )}

        {(lobbyState === "select" || lobbyState === "ready") && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-foreground">Escolha seu Pokémon</h2>
                <div className="flex items-center gap-2 text-sm">
                  <span className={`w-2 h-2 rounded-full ${myReady ? "bg-green-500" : "bg-muted"}`}></span>
                  <span className="text-muted-foreground">Você</span>
                  <span className="text-muted-foreground mx-1">vs</span>
                  <span className={`w-2 h-2 rounded-full ${oppReady ? "bg-green-500" : "bg-yellow-500 animate-pulse"}`}></span>
                  <span className="text-muted-foreground">{oppName}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[420px] overflow-y-auto pr-1">
                {allPokemon.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPokemon(p)}
                    disabled={myReady}
                    className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      myPokemon?.id === p.id
                        ? "border-primary bg-primary/10 ring-1 ring-primary"
                        : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                    } ${myReady ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <img src={p.spriteUrl} alt={p.name} className="w-12 h-12 object-contain" style={{ imageRendering: "pixelated" }} />
                    <span className="text-xs font-semibold text-foreground truncate w-full text-center">{p.name}</span>
                    <div className="flex gap-1">
                      {p.types.map(t => <TypeBadge key={t} type={t} size="xs" />)}
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono">{p.tier}</span>
                  </button>
                ))}
              </div>

              {myPokemon && !myReady && (
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1 bg-card border border-border rounded-lg px-3 py-2 flex items-center gap-3">
                    <img src={myPokemon.spriteUrl} alt={myPokemon.name} className="w-10 h-10 object-contain" style={{ imageRendering: "pixelated" }} />
                    <div>
                      <div className="text-sm font-semibold text-foreground">{myPokemon.name}</div>
                      <div className="flex gap-1 mt-0.5">
                        {myPokemon.types.map(t => <TypeBadge key={t} type={t} size="xs" />)}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleReady}
                    className="bg-green-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer text-sm"
                  >
                    ✓ Pronto!
                  </button>
                </div>
              )}

              {myReady && (
                <div className="mt-4 bg-green-600/20 border border-green-600/40 rounded-lg px-4 py-3 text-center">
                  <p className="text-green-400 font-semibold text-sm">
                    {oppReady ? "🚀 Iniciando batalha..." : "✓ Você está pronto! Aguardando oponente..."}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              {oppPokemon && (
                <div className="bg-card border border-border rounded-lg p-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">{oppName} escolheu</div>
                  <div className="flex items-center gap-3">
                    <img src={oppPokemon.spriteUrl} alt={oppPokemon.name} className="w-12 h-12 object-contain" style={{ imageRendering: "pixelated" }} />
                    <div>
                      <div className="font-semibold text-foreground">{oppPokemon.name}</div>
                      <div className="flex gap-1 mt-1">
                        {oppPokemon.types.map(t => <TypeBadge key={t} type={t} size="xs" />)}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-card border border-border rounded-lg p-3 flex-1 flex flex-col">
                <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Chat</div>
                <div className="flex-1 overflow-y-auto min-h-[150px] max-h-[200px] space-y-1 mb-2 pr-1">
                  {chatLog.length === 0 && (
                    <p className="text-xs text-muted-foreground text-center mt-4">Mande uma mensagem!</p>
                  )}
                  {chatLog.map((msg, i) => (
                    <div key={i} className={`text-xs rounded px-2 py-1 ${msg.isOwn ? "bg-primary/20 text-primary ml-4" : "bg-muted text-foreground mr-4"}`}>
                      <span className="font-semibold">{msg.name}: </span>{msg.text}
                    </div>
                  ))}
                  <div ref={chatBottomRef} />
                </div>
                <div className="flex gap-1">
                  <input
                    className="flex-1 bg-muted border border-border rounded px-2 py-1 text-xs text-foreground focus:outline-none"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && sendChat()}
                    placeholder="Mensagem..."
                    maxLength={100}
                  />
                  <button onClick={sendChat} className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded cursor-pointer">→</button>
                </div>
              </div>

              {status && (
                <div className="bg-muted rounded-lg px-3 py-2 text-xs text-muted-foreground text-center">
                  {status}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
