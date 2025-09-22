import React from "react";
import type { Player } from "../types";

export default function PlayerBadge({ p }: { p: Player }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 6,
      padding: "10px 14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      border: "1px solid #ddd"
    }}>
      <div><strong>{p.name}</strong> <span style={{ opacity: .7 }}>({p.info.occupation})</span></div>
      <div style={{ fontSize: 12 }}>
        <span style={{
          display: "inline-block",
          width: 10, height: 10, borderRadius: "50%",
          background: p.online ? "limegreen" : "gray",
          marginRight: 6
        }} />
        {p.online ? "online" : "offline"} {p.ready ? " | ready" : ""}
      </div>
    </div>
  );
}
