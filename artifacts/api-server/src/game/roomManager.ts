export interface Player {
  socketId: string;
  name: string;
  pokemonId?: string;
}

export interface Room {
  code: string;
  host: Player;
  guest?: Player;
  status: "waiting" | "selecting" | "battle" | "finished";
  createdAt: number;
}

const rooms = new Map<string, Room>();

function genCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function createRoom(host: Player): Room {
  let code = genCode();
  while (rooms.has(code)) code = genCode();
  const room: Room = { code, host, status: "waiting", createdAt: Date.now() };
  rooms.set(code, room);
  return room;
}

export function joinRoom(code: string, guest: Player): Room | null {
  const room = rooms.get(code.toUpperCase());
  if (!room || room.guest || room.status !== "waiting") return null;
  room.guest = guest;
  room.status = "selecting";
  return room;
}

export function getRoom(code: string): Room | null {
  return rooms.get(code.toUpperCase()) ?? null;
}

export function getRoomBySocketId(socketId: string): Room | null {
  for (const room of rooms.values()) {
    if (room.host.socketId === socketId || room.guest?.socketId === socketId) return room;
  }
  return null;
}

export function removeRoom(code: string): void {
  rooms.delete(code);
}

export function cleanStaleRooms(): void {
  const cutoff = Date.now() - 3600_000;
  for (const [code, room] of rooms.entries()) {
    if (room.createdAt < cutoff) rooms.delete(code);
  }
}

setInterval(cleanStaleRooms, 600_000);
