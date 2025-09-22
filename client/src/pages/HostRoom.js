import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { createRoom } from "../api";
export default function HostRoom() {
    const nav = useNavigate();
    const [name, setName] = useState("");
    const [maxPlayers, setMaxPlayers] = useState(4);
    const [duration, setDuration] = useState("nolimit");
    const [access, setAccess] = useState("private");
    const create = async () => {
        const host_id = localStorage.getItem("player_id");
        if (!host_id)
            return alert("Create player first");
        const room = await createRoom({ host_id, room_name: name || "New Room", max_players: maxPlayers, duration, access });
        nav(`/lobby/${room.room_id}`);
    };
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("h1", { children: "Host Room" }), _jsxs(Card, { children: [_jsxs("div", { children: [_jsx("div", { style: { marginBottom: 8 }, children: "Name" }), _jsx("input", { value: name, onChange: e => setName(e.target.value), placeholder: "Room name" })] }), _jsxs("div", { style: { marginTop: 16 }, children: [_jsx("div", { children: "Players" }), [1, 2, 3, 4].map(n => (_jsx("button", { onClick: () => setMaxPlayers(n), style: { marginRight: 8, background: n === maxPlayers ? "#bbb" : "" }, children: n }, n)))] }), _jsxs("div", { style: { marginTop: 16 }, children: [_jsx("div", { children: "Duration" }), _jsx("button", { onClick: () => setDuration("5y"), style: { marginRight: 8, background: duration === "5y" ? "#bbb" : "" }, children: "5 years" }), _jsx("button", { onClick: () => setDuration("10y"), style: { marginRight: 8, background: duration === "10y" ? "#bbb" : "" }, children: "10 years" }), _jsx("button", { onClick: () => setDuration("nolimit"), style: { background: duration === "nolimit" ? "#bbb" : "" }, children: "No limit" })] }), _jsxs("div", { style: { marginTop: 16 }, children: [_jsx("div", { children: "Access" }), _jsx("button", { onClick: () => setAccess("public"), style: { marginRight: 8, background: access === "public" ? "#bbb" : "" }, children: "Public" }), _jsx("button", { onClick: () => setAccess("private"), style: { background: access === "private" ? "#bbb" : "" }, children: "Private" })] }), _jsxs("div", { style: { display: "flex", gap: 12, marginTop: 20 }, children: [_jsx("button", { onClick: create, children: "Create" }), _jsx("button", { onClick: () => nav("/"), children: "back" })] })] })] }));
}
