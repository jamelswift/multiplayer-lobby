import { io } from "socket.io-client";

export const connectSocket = (player_id: string) =>
  io(import.meta.env.VITE_WS_URL ?? "http://localhost:4000", {
    query: { player_id }
  });
