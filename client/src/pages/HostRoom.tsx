import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { createRoom } from "../api";

export default function HostRoom() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [duration, setDuration] = useState<"5y"|"10y"|"nolimit">("nolimit");
  const [access, setAccess] = useState<"public"|"private">("private");

  const create = async () => {
    const host_id = localStorage.getItem("player_id");
    if (!host_id) return alert("Create player first");
    const room = await createRoom({ host_id, room_name: name || "New Room", max_players: maxPlayers, duration, access });
    nav(`/lobby/${room.room_id}`);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Host Room</h1>
      <Card>
        <div>
          <div style={{ marginBottom: 8 }}>Name</div>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Room name" />
        </div>

        <div style={{ marginTop: 16 }}>
          <div>Players</div>
          {[1,2,3,4].map(n => (
            <button key={n} onClick={()=>setMaxPlayers(n)} style={{ marginRight: 8, background: n===maxPlayers ? "#bbb":"" }}>{n}</button>
          ))}
        </div>

        <div style={{ marginTop: 16 }}>
          <div>Duration</div>
          <button onClick={()=>setDuration("5y")} style={{ marginRight:8, background: duration==="5y"?"#bbb":"" }}>5 years</button>
          <button onClick={()=>setDuration("10y")} style={{ marginRight:8, background: duration==="10y"?"#bbb":"" }}>10 years</button>
          <button onClick={()=>setDuration("nolimit")} style={{ background: duration==="nolimit"?"#bbb":"" }}>No limit</button>
        </div>

        <div style={{ marginTop: 16 }}>
          <div>Access</div>
          <button onClick={()=>setAccess("public")} style={{ marginRight:8, background: access==="public"?"#bbb":"" }}>Public</button>
          <button onClick={()=>setAccess("private")} style={{ background: access==="private"?"#bbb":"" }}>Private</button>
        </div>

        <div style={{ display:"flex", gap:12, marginTop: 20 }}>
          <button onClick={create}>Create</button>
          <button onClick={()=>nav("/")}>back</button>
        </div>
      </Card>
    </div>
  );
}
