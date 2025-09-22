import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { createPlayer, createPlayersBulk, publicRooms, joinRoomById, joinByCode } from "../api";
export default function Home() {
    const nav = useNavigate();
    const [playerId, setPlayerId] = useState("");
    const [playerName, setPlayerName] = useState("Player 1");
    const [rooms, setRooms] = useState([]);
    const [joinCode, setJoinCode] = useState("");
    const makePlayer = async () => {
        const p = await createPlayer(playerName);
        localStorage.setItem("player_id", p.player_id);
        setPlayerId(p.player_id);
        alert(`Created ${p.name}`);
    };
    const make4Players = async () => {
        const list = await createPlayersBulk(["Player 1", "Player 2", "Player 3", "Player 4"]);
        alert(`Created ${list.length} players`);
    };
    const refreshRooms = async () => setRooms(await publicRooms());
    const quickJoin = async (room_id) => {
        const pid = localStorage.getItem("player_id") || playerId;
        if (!pid)
            return alert("Create player first");
        const r = await joinRoomById(room_id, pid);
        nav(`/lobby/${r.room_id}`);
    };
    const joinPrivate = async () => {
        const pid = localStorage.getItem("player_id") || playerId;
        if (!pid)
            return alert("Create player first");
        const r = await joinByCode(pid, joinCode.trim());
        nav(`/lobby/${r.room_id}`);
    };
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("h1", { children: "Multiplayer" }), _jsxs(Card, { children: [_jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [_jsx("input", { value: playerName, onChange: e => setPlayerName(e.target.value), placeholder: "Your name" }), _jsx("button", { onClick: makePlayer, children: "Create Player" }), _jsx("button", { onClick: make4Players, children: "Create 4 demo players" }), _jsxs("div", { style: { opacity: .8 }, children: ["player_id: ", playerId || localStorage.getItem("player_id") || "-"] })] }), _jsx("hr", { style: { margin: "18px 0" } }), _jsxs("div", { style: { display: "flex", gap: 12 }, children: [_jsx("button", { onClick: () => nav("/host"), children: "Host Room" }), _jsx("button", { onClick: refreshRooms, children: "Find Room" }), _jsx("input", { style: { marginLeft: "auto" }, placeholder: "Private code", value: joinCode, onChange: e => setJoinCode(e.target.value) }), _jsx("button", { onClick: joinPrivate, children: "Join (Private)" })] }), _jsx("div", { style: { marginTop: 16 }, children: rooms.map(r => (_jsxs("div", { style: { display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #ddd" }, children: [_jsxs("div", { style: { width: 220 }, children: [_jsx("strong", { children: r.room_name }), " (", r.access, ")"] }), _jsx("div", { children: r.host }), _jsxs("div", { children: [r.players, "/", r.max_players] }), _jsx("div", { children: r.duration }), _jsx("button", { onClick: () => quickJoin(r.room_id), children: "Join" })] }, r.room_id))) })] })] }));
}
