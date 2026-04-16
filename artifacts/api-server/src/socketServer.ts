import { Server as SocketIOServer } from "socket.io";
import type { Server as HttpServer } from "http";
import { createRoom, joinRoom, getRoomBySocketId, removeRoom, getRoom } from "./game/roomManager";
import { logger } from "./lib/logger";

export function attachSocketIO(httpServer: HttpServer): SocketIOServer {
  const io = new SocketIOServer(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] },
    path: "/socket.io",
  });

  io.on("connection", (socket) => {
    logger.info({ socketId: socket.id }, "Socket connected");

    socket.on("create-room", ({ name }: { name: string }) => {
      const room = createRoom({ socketId: socket.id, name });
      socket.join(room.code);
      socket.emit("room-created", { code: room.code });
      logger.info({ code: room.code, name }, "Room created");
    });

    socket.on("join-room", ({ code, name }: { code: string; name: string }) => {
      const room = joinRoom(code, { socketId: socket.id, name });
      if (!room) {
        socket.emit("join-error", { message: "Sala não encontrada ou já está cheia." });
        return;
      }
      socket.join(room.code);
      socket.emit("room-joined", { code: room.code, hostName: room.host.name });
      io.to(room.code).emit("opponent-connected", { guestName: name });
      logger.info({ code: room.code, name }, "Player joined room");
    });

    socket.on("pokemon-selected", ({ pokemonData }: { pokemonData: unknown }) => {
      const room = getRoomBySocketId(socket.id);
      if (!room) return;
      const isHost = room.host.socketId === socket.id;
      socket.to(room.code).emit("opponent-pokemon", { pokemonData, isHost });
    });

    socket.on("battle-ready", ({ pokemonData }: { pokemonData: unknown }) => {
      const room = getRoomBySocketId(socket.id);
      if (!room) return;
      const isHost = room.host.socketId === socket.id;
      if (isHost) {
        room.host.pokemonId = "ready";
      } else if (room.guest) {
        room.guest.pokemonId = "ready";
      }
      socket.to(room.code).emit("opponent-ready", { isHost, pokemonData });
      if (room.host.pokemonId === "ready" && room.guest?.pokemonId === "ready") {
        io.to(room.code).emit("battle-start");
        room.status = "battle";
      }
    });

    socket.on("host-state", ({ state }: { state: unknown }) => {
      const room = getRoomBySocketId(socket.id);
      if (!room || room.host.socketId !== socket.id) return;
      socket.to(room.code).emit("state-update", { state });
    });

    socket.on("guest-move", ({ moveIndex }: { moveIndex: number }) => {
      const room = getRoomBySocketId(socket.id);
      if (!room || room.guest?.socketId !== socket.id) return;
      io.to(room.host.socketId).emit("guest-move-received", { moveIndex });
    });

    socket.on("battle-ended", ({ winner }: { winner: string }) => {
      const room = getRoomBySocketId(socket.id);
      if (!room) return;
      socket.to(room.code).emit("opponent-battle-ended", { winner });
    });

    socket.on("chat-message", ({ text }: { text: string }) => {
      const room = getRoomBySocketId(socket.id);
      if (!room) return;
      const isHost = room.host.socketId === socket.id;
      const name = isHost ? room.host.name : (room.guest?.name ?? "?");
      io.to(room.code).emit("chat-message", { name, text, isOwn: false });
      socket.emit("chat-message", { name, text, isOwn: true });
    });

    socket.on("disconnect", () => {
      const room = getRoomBySocketId(socket.id);
      if (!room) return;
      socket.to(room.code).emit("opponent-disconnected");
      removeRoom(room.code);
      logger.info({ code: room.code }, "Room removed after disconnect");
    });
  });

  return io;
}
