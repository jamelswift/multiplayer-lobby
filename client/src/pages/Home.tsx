import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { createPlayer, createPlayersBulk, publicRooms, joinRoomById, joinByCode } from "../api";
import type { PublicRoomSummary } from "../types";

export default function Home() {
  const nav = useNavigate();
  const [playerId, setPlayerId] = useState<string>("");
  const [playerName, setPlayerName] = useState("Player 1");
  const [rooms, setRooms] = useState<PublicRoomSummary[]>([]);
  const [joinCode, setJoinCode] = useState("");

  const makePlayer = async () => {
    const p = await createPlayer(playerName);
    localStorage.setItem("player_id", p.player_id);
    setPlayerId(p.player_id);
    alert(`Created ${p.name}`);
  };

  const make4Players = async () => {
    const list = await createPlayersBulk(["Player 1","Player 2","Player 3","Player 4"]);
    alert(`Created ${list.length} players`);
  };

  const refreshRooms = async () => setRooms(await publicRooms());

  const quickJoin = async (room_id: string) => {
    const pid = localStorage.getItem("player_id") || playerId;
    if (!pid) return alert("Create player first");
    const r = await joinRoomById(room_id, pid);
    nav(`/lobby/${r.room_id}`);
  };

  const joinPrivate = async () => {
    const pid = localStorage.getItem("player_id") || playerId;
    if (!pid) return alert("Create player first");
    const r = await joinByCode(pid, joinCode.trim());
    nav(`/lobby/${r.room_id}`);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Multiplayer</h1>
      <Card>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input value={playerName} onChange={e => setPlayerName(e.target.value)} placeholder="Your name" />
          <button onClick={makePlayer}>Create Player</button>
          <button onClick={make4Players}>Create 4 demo players</button>
          <div style={{ opacity:.8 }}>player_id: {playerId || localStorage.getItem("player_id") || "-"}</div>
        </div>

        <hr style={{ margin: "18px 0" }} />

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => nav("/host")}>Host Room</button>
          <button onClick={refreshRooms}>Find Room</button>
          <input style={{ marginLeft: "auto" }} placeholder="Private code" value={joinCode} onChange={e=>setJoinCode(e.target.value)} />
          <button onClick={joinPrivate}>Join (Private)</button>
        </div>

        <div style={{ marginTop: 16 }}>
          {rooms.map(r => (
            <div key={r.room_id} style={{ display:"flex", gap:12, padding:"10px 0", borderBottom:"1px solid #ddd" }}>
              <div style={{ width: 220 }}><strong>{r.room_name}</strong> ({r.access})</div>
              <div>{r.host}</div>
              <div>{r.players}/{r.max_players}</div>
              <div>{r.duration}</div>
              <button onClick={() => quickJoin(r.room_id)}>Join</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
