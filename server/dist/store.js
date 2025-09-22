"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DB = void 0;
exports.createPlayer = createPlayer;
exports.setOnline = setOnline;
exports.getPublicRooms = getPublicRooms;
exports.createRoom = createRoom;
exports.joinRoomById = joinRoomById;
exports.joinRoomByCode = joinRoomByCode;
exports.leaveRoom = leaveRoom;
exports.toggleReady = toggleReady;
exports.startGame = startGame;
const nanoid_1 = require("nanoid");
const goals = [
    {
        goal_id: "g1",
        title: "Save ฿1,000,000",
        description: "Save up to ฿1,000,000 within the time limit.",
        targetAmount: 1_000_000
    },
    { goal_id: "g2", title: "Debt Free", description: "Pay off all debts." }
];
exports.DB = {
    players: new Map(),
    rooms: new Map(),
    socketsByPlayer: new Map() // player_id -> socket.id
};
// ---- Player helpers ----
function createPlayer(name, info) {
    const p = {
        player_id: (0, nanoid_1.nanoid)(),
        name,
        online: true,
        created_at: Date.now(),
        info: {
            occupation: info?.occupation ?? "Teacher",
            income: info?.income ?? 35000,
            expenses: info?.expenses ?? 15000,
            debt: info?.debt ?? 100000,
            goal: info?.goal ?? goals[0]
        },
        ready: false,
        room_id: null
    };
    exports.DB.players.set(p.player_id, p);
    return p;
}
function setOnline(player_id, online) {
    const p = exports.DB.players.get(player_id);
    if (p)
        p.online = online;
}
function getPublicRooms() {
    return [...exports.DB.rooms.values()]
        .filter(r => r.access === "public" && r.status === "waiting")
        .map(r => ({
        room_id: r.room_id,
        room_name: r.room_name,
        host: exports.DB.players.get(r.host_id)?.name ?? "Host",
        players: r.players.length,
        max_players: r.max_players,
        duration: r.duration === "nolimit" ? "No limit" : (r.duration === "5y" ? "5 years" : "10 years"),
        access: r.access,
        status: r.status
    }));
}
// ---- Room helpers ----
function createRoom(params) {
    const room = {
        room_id: (0, nanoid_1.nanoid)(),
        room_name: params.room_name || "New Room",
        host_id: params.host_id,
        max_players: Math.min(Math.max(params.max_players, 1), 4),
        duration: params.duration,
        access: params.access,
        join_code: params.access === "private" ? String(Math.floor(1000 + Math.random() * 9000)) : undefined,
        status: "waiting",
        created_at: Date.now(),
        players: [params.host_id]
    };
    exports.DB.rooms.set(room.room_id, room);
    const host = exports.DB.players.get(params.host_id);
    if (host)
        host.room_id = room.room_id;
    return room;
}
function joinRoomById(player_id, room_id) {
    const r = exports.DB.rooms.get(room_id);
    if (!r)
        return;
    if (r.status !== "waiting")
        return;
    if (r.players.length >= r.max_players)
        return;
    if (!r.players.includes(player_id)) {
        r.players.push(player_id);
    }
    const p = exports.DB.players.get(player_id);
    if (p)
        p.room_id = r.room_id;
    return r;
}
function joinRoomByCode(player_id, code) {
    const r = [...exports.DB.rooms.values()].find(x => x.join_code === code && x.status === "waiting");
    if (!r)
        return;
    return joinRoomById(player_id, r.room_id);
}
function leaveRoom(player_id) {
    const p = exports.DB.players.get(player_id);
    if (!p || !p.room_id)
        return;
    const r = exports.DB.rooms.get(p.room_id);
    if (!r) {
        p.room_id = null;
        return;
    }
    r.players = r.players.filter(id => id !== player_id);
    p.room_id = null;
    p.ready = false;
    // if host leaves, assign new host or delete room
    if (r.host_id === player_id) {
        if (r.players.length === 0) {
            exports.DB.rooms.delete(r.room_id);
        }
        else {
            r.host_id = r.players[0];
        }
    }
}
function toggleReady(player_id, ready) {
    const p = exports.DB.players.get(player_id);
    if (p)
        p.ready = ready;
}
function startGame(room_id) {
    const r = exports.DB.rooms.get(room_id);
    if (!r)
        return false;
    const everyReady = r.players.every(pid => exports.DB.players.get(pid)?.ready);
    if (!everyReady)
        return false;
    r.status = "ongoing";
    return true;
}
