"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("./store");
const router = (0, express_1.Router)();
// Create single player
router.post("/players", (req, res) => {
    const { name, info } = req.body ?? {};
    const p = (0, store_1.createPlayer)(name || "Player", info);
    res.json(p);
});
// Create many players (helper for demo)
router.post("/players/bulk", (req, res) => {
    const { names } = req.body;
    const players = names.map(n => (0, store_1.createPlayer)(n));
    res.json(players);
});
// Public room list
router.get("/rooms/public", (req, res) => {
    res.json((0, store_1.getPublicRooms)());
});
// Create room (host)
router.post("/rooms", (req, res) => {
    const { host_id, room_name, max_players, duration, access } = req.body;
    if (!store_1.DB.players.has(host_id))
        return res.status(400).json({ error: "host not found" });
    const room = (0, store_1.createRoom)({ host_id, room_name, max_players, duration, access });
    res.json(room);
});
// Join by room id (for public list)
router.post("/rooms/:room_id/join", (req, res) => {
    const { player_id } = req.body;
    const room = (0, store_1.joinRoomById)(player_id, req.params.room_id);
    if (!room)
        return res.status(400).json({ error: "cannot join room" });
    res.json(room);
});
// Join by code (private)
router.post("/join-by-code", (req, res) => {
    const { player_id, code } = req.body;
    const room = (0, store_1.joinRoomByCode)(player_id, code);
    if (!room)
        return res.status(400).json({ error: "invalid code or room full" });
    res.json(room);
});
// Leave room
router.post("/rooms/:room_id/leave", (req, res) => {
    const { player_id } = req.body;
    (0, store_1.leaveRoom)(player_id);
    res.json({ ok: true });
});
// Ready
router.post("/rooms/:room_id/ready", (req, res) => {
    const { player_id, ready } = req.body;
    (0, store_1.toggleReady)(player_id, !!ready);
    res.json({ ok: true });
});
// Start game (host)
router.post("/rooms/:room_id/start", (req, res) => {
    const ok = (0, store_1.startGame)(req.params.room_id);
    res.json({ ok });
});
// Room detail (for lobby UI refresh)
router.get("/rooms/:room_id", (req, res) => {
    const r = store_1.DB.rooms.get(req.params.room_id);
    if (!r)
        return res.status(404).json({ error: "not found" });
    const players = r.players.map(pid => store_1.DB.players.get(pid));
    res.json({ ...r, players });
});
exports.default = router;
