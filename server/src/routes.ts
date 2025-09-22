import { Router } from "express";
import { createPlayer, createRoom, getPublicRooms, joinRoomByCode, joinRoomById, leaveRoom, toggleReady, startGame, DB } from "./store";

const router = Router();

// Create single player
router.post("/players", (req, res) => {
  const { name, info } = req.body ?? {};
  const p = createPlayer(name || "Player", info);
  res.json(p);
});

// Create many players (helper for demo)
router.post("/players/bulk", (req, res) => {
  const { names } = req.body as { names: string[] };
  const players = names.map(n => createPlayer(n));
  res.json(players);
});

// Public room list
router.get("/rooms/public", (req, res) => {
  res.json(getPublicRooms());
});

// Create room (host)
router.post("/rooms", (req, res) => {
  const { host_id, room_name, max_players, duration, access } = req.body;
  if (!DB.players.has(host_id)) return res.status(400).json({ error: "host not found" });
  const room = createRoom({ host_id, room_name, max_players, duration, access });
  res.json(room);
});

// Join by room id (for public list)
router.post("/rooms/:room_id/join", (req, res) => {
  const { player_id } = req.body;
  const room = joinRoomById(player_id, req.params.room_id);
  if (!room) return res.status(400).json({ error: "cannot join room" });
  res.json(room);
});

// Join by code (private)
router.post("/join-by-code", (req, res) => {
  const { player_id, code } = req.body;
  const room = joinRoomByCode(player_id, code);
  if (!room) return res.status(400).json({ error: "invalid code or room full" });
  res.json(room);
});

// Leave room
router.post("/rooms/:room_id/leave", (req, res) => {
  const { player_id } = req.body;
  leaveRoom(player_id);
  res.json({ ok: true });
});

// Ready
router.post("/rooms/:room_id/ready", (req, res) => {
  const { player_id, ready } = req.body;
  toggleReady(player_id, !!ready);
  res.json({ ok: true });
});

// Start game (host)
router.post("/rooms/:room_id/start", (req, res) => {
  const ok = startGame(req.params.room_id);
  res.json({ ok });
});

// Room detail (for lobby UI refresh)
router.get("/rooms/:room_id", (req, res) => {
  const r = DB.rooms.get(req.params.room_id);
  if (!r) return res.status(404).json({ error: "not found" });
  const players = r.players.map(pid => DB.players.get(pid));
  res.json({ ...r, players });
});

export default router;
