import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { getRoom } from "../api";
import type { Player } from "../types";

export default function PlayerSetup() {
  const nav = useNavigate();
  const { pid } = useParams<{ pid: string }>();
  const [player, setPlayer] = useState<Player | null>(null);

  useEffect(() => {
    const roomId = history.state?.usr?.roomId || sessionStorage.getItem("roomId");
    (async () => {
      // quick search in all rooms (lightweight demo: we rely on last joined room id saved earlier)
      if (!roomId) return;
      const room = await getRoom(roomId);
      const p = room.players.find(p => p.player_id === pid);
      setPlayer(p ?? null);
    })();
  }, [pid]);

  if (!player) return <div style={{ padding: 24 }}>Loading...</div>;

  return (
    <div style={{ padding: 24 }}>
      <h1>Player Name : {player.name}</h1>
      <Card>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap: 16 }}>
          <div><strong>Occupation:</strong> {player.info.occupation}</div>
          <div><strong>Choose a Goal:</strong> {player.info.goal.title}</div>
        </div>

        <div style={{ marginTop: 16 }}>
          <strong>Info:</strong>
          <div style={{ marginLeft: 40, marginTop: 8 }}>
            <div>Income: ฿{player.info.income.toLocaleString()}</div>
            <div>Expenses: ฿{player.info.expenses.toLocaleString()}</div>
            <div>Debt: ฿{player.info.debt.toLocaleString()}</div>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <strong>Goal Details:</strong>
          <p style={{ marginLeft: 40 }}>{player.info.goal.description}</p>
        </div>
      </Card>

      <div style={{ marginTop: 16 }}>
        <button onClick={() => nav(-1)}>Confirm</button>
      </div>
    </div>
  );
}
