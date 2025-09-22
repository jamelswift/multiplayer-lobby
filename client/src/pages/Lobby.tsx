import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../components/Card";
import PlayerBadge from "../components/PlayerBadge";
import { connectSocket } from "../socket";
import { getRoom, leaveRoom, setReady, startGame } from "../api";
import type { Player, RoomWithPlayers } from "../types";
import type { Socket } from "socket.io-client";

export default function Lobby() {
  const nav = useNavigate();
  const { id = "" } = useParams();
  const [room, setRoom] = useState<RoomWithPlayers | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [isReady, setIsReady] = useState(false);

  const pid = useMemo(() => localStorage.getItem("player_id") || "", []);

  useEffect(() => {
    if (!pid) {
      alert("Create player first");
      nav("/");
      return;
    }

    const sock: Socket = connectSocket(pid);

    const handleConnect = async () => {
      const data = await getRoom(id);
      setRoom(data);
      setPlayers(data.players);
      sock.emit("room:join", { player_id: pid, room_id: id });
    };

    const handleUpdate = async () => {
      const data = await getRoom(id);
      setRoom(data);
      setPlayers(data.players);
    };

    const handleReadyUpdate = ({ player_id, ready }: { player_id: string; ready: boolean }) => {
      setPlayers(ps => ps.map(p => p.player_id === player_id ? { ...p, ready } : p));
    };

    const handleStarted = ({ ok }: { ok: boolean }) => {
      if (ok) alert("Game started!");
    };

    // register listeners
    sock.on("connect", handleConnect);
    sock.on("room:update", handleUpdate);
    sock.on("room:ready:update", handleReadyUpdate);
    sock.on("room:started", handleStarted);

    // ✅ cleanup (remove listeners + disconnect)
    return () => {
      sock.off("connect", handleConnect);
      sock.off("room:update", handleUpdate);
      sock.off("room:ready:update", handleReadyUpdate);
      sock.off("room:started", handleStarted);
      sock.disconnect();
    };
  }, [id, pid, nav]);

  if (!room) return <div style={{ padding: 24 }}>Loading...</div>;

  const me = players.find(p => p.player_id === pid);
  const host = players.find(p => p.player_id === room.host_id);

  const leave = async () => {
    await leaveRoom(room.room_id, pid);
    nav("/");
  };

  const onReady = async () => {
    await setReady(room.room_id, pid, !isReady);
    setIsReady(x => !x);
  };

  const onStart = async () => {
    const ok = await startGame(room.room_id);
    if (!ok) alert("All players must be ready!");
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Waiting for players to join...</h1>
      <Card>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
          <div>Room Name: <strong>{room.room_name}</strong></div>
          <div>Host: <strong>{host?.name}</strong></div>
          <div>Access: <strong>{room.access === "private" ? "Private" : "Public"}</strong></div>
          <div>Game Duration: <strong>
            {room.duration === "nolimit" ? "No limit" :
             room.duration === "5y" ? "5 years" : "10 years"}
          </strong></div>
          {room.access === "private" && <div>Code: <strong>{room.join_code}</strong></div>}
          <div>Players: <strong>{players.length}/{room.max_players}</strong></div>
        </div>

        <div style={{ display: "grid", gap: 10 }}>
          {Array.from({ length: room.max_players }).map((_, i) => {
            const p = players[i];
            return (
              <div key={i}>
                {p
                  ? <PlayerBadge p={p} />
                  : <div style={{
                      background: "#fff",
                      padding: 12,
                      borderRadius: 6,
                      border: "1px dashed #bbb",
                      color: "#888"
                    }}>
                      Waiting...
                    </div>}
              </div>
            );
          })}
        </div>

        {me && (
          <>
            <hr style={{ margin: "18px 0" }} />
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={onReady}>{isReady ? "Unready" : "Ready"}</button>
              {pid === room.host_id && <button onClick={onStart}>Start Game</button>}
              <button onClick={leave}>Leave Room</button>
              <button onClick={() => nav(`/player-setup/${me.player_id}`)} style={{ marginLeft: "auto" }}>
                View Player Info
              </button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
