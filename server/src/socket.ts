import type { Server } from "socket.io";
import { DB, setOnline, joinRoomById, leaveRoom, toggleReady, startGame } from "./store";

export function initSocket(io: Server) {
  io.on("connection", (socket) => {
    const { player_id } = socket.handshake.query as { player_id?: string };

    if (player_id) {
      DB.socketsByPlayer.set(player_id, socket.id);
      setOnline(player_id, true);
      io.emit("presence:update", { player_id, online: true });
    }

    socket.on("room:join", ({ player_id, room_id }) => {
      const r = joinRoomById(player_id, room_id);
      if (!r) return;
      socket.join(room_id);
      io.to(room_id).emit("room:update", { room_id, players: r.players.map(id => DB.players.get(id)) });
    });

    socket.on("room:leave", ({ player_id }) => {
      const prev = DB.players.get(player_id)?.room_id || "";
      leaveRoom(player_id);
      socket.leave(prev);
      io.to(prev).emit("room:update", { room_id: prev, players: DB.rooms.get(prev)?.players.map(id => DB.players.get(id)) ?? [] });
    });

    socket.on("room:ready", ({ player_id, ready }) => {
      toggleReady(player_id, ready);
      const room_id = DB.players.get(player_id)?.room_id;
      if (room_id) {
        io.to(room_id).emit("room:ready:update", { player_id, ready });
      }
    });

    socket.on("room:start", ({ room_id }) => {
      const ok = startGame(room_id);
      io.to(room_id).emit("room:started", { ok });
    });

    socket.on("disconnect", () => {
      if (player_id) {
        setOnline(player_id, false);
        DB.socketsByPlayer.delete(player_id);
        io.emit("presence:update", { player_id, online: false });
      }
    });
  });
}
