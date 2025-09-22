"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initSocket = initSocket;
const store_1 = require("./store");
function initSocket(io) {
    io.on("connection", (socket) => {
        const { player_id } = socket.handshake.query;
        if (player_id) {
            store_1.DB.socketsByPlayer.set(player_id, socket.id);
            (0, store_1.setOnline)(player_id, true);
            io.emit("presence:update", { player_id, online: true });
        }
        socket.on("room:join", ({ player_id, room_id }) => {
            const r = (0, store_1.joinRoomById)(player_id, room_id);
            if (!r)
                return;
            socket.join(room_id);
            io.to(room_id).emit("room:update", { room_id, players: r.players.map(id => store_1.DB.players.get(id)) });
        });
        socket.on("room:leave", ({ player_id }) => {
            const prev = store_1.DB.players.get(player_id)?.room_id || "";
            (0, store_1.leaveRoom)(player_id);
            socket.leave(prev);
            io.to(prev).emit("room:update", { room_id: prev, players: store_1.DB.rooms.get(prev)?.players.map(id => store_1.DB.players.get(id)) ?? [] });
        });
        socket.on("room:ready", ({ player_id, ready }) => {
            (0, store_1.toggleReady)(player_id, ready);
            const room_id = store_1.DB.players.get(player_id)?.room_id;
            if (room_id) {
                io.to(room_id).emit("room:ready:update", { player_id, ready });
            }
        });
        socket.on("room:start", ({ room_id }) => {
            const ok = (0, store_1.startGame)(room_id);
            io.to(room_id).emit("room:started", { ok });
        });
        socket.on("disconnect", () => {
            if (player_id) {
                (0, store_1.setOnline)(player_id, false);
                store_1.DB.socketsByPlayer.delete(player_id);
                io.emit("presence:update", { player_id, online: false });
            }
        });
    });
}
