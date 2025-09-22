import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../components/Card";
import PlayerBadge from "../components/PlayerBadge";
import { connectSocket } from "../socket";
import { getRoom, leaveRoom, setReady, startGame } from "../api";
export default function Lobby() {
    const nav = useNavigate();
    const { id = "" } = useParams();
    const [room, setRoom] = useState(null);
    const [players, setPlayers] = useState([]);
    const [isReady, setIsReady] = useState(false);
    const pid = useMemo(() => localStorage.getItem("player_id") || "", []);
    useEffect(() => {
        if (!pid) {
            alert("Create player first");
            nav("/");
            return;
        }
        const sock = connectSocket(pid);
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
        const handleReadyUpdate = ({ player_id, ready }) => {
            setPlayers(ps => ps.map(p => p.player_id === player_id ? { ...p, ready } : p));
        };
        const handleStarted = ({ ok }) => {
            if (ok)
                alert("Game started!");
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
    if (!room)
        return _jsx("div", { style: { padding: 24 }, children: "Loading..." });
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
        if (!ok)
            alert("All players must be ready!");
    };
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsx("h1", { children: "Waiting for players to join..." }), _jsxs(Card, { children: [_jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }, children: [_jsxs("div", { children: ["Room Name: ", _jsx("strong", { children: room.room_name })] }), _jsxs("div", { children: ["Host: ", _jsx("strong", { children: host?.name })] }), _jsxs("div", { children: ["Access: ", _jsx("strong", { children: room.access === "private" ? "Private" : "Public" })] }), _jsxs("div", { children: ["Game Duration: ", _jsx("strong", { children: room.duration === "nolimit" ? "No limit" :
                                            room.duration === "5y" ? "5 years" : "10 years" })] }), room.access === "private" && _jsxs("div", { children: ["Code: ", _jsx("strong", { children: room.join_code })] }), _jsxs("div", { children: ["Players: ", _jsxs("strong", { children: [players.length, "/", room.max_players] })] })] }), _jsx("div", { style: { display: "grid", gap: 10 }, children: Array.from({ length: room.max_players }).map((_, i) => {
                            const p = players[i];
                            return (_jsx("div", { children: p
                                    ? _jsx(PlayerBadge, { p: p })
                                    : _jsx("div", { style: {
                                            background: "#fff",
                                            padding: 12,
                                            borderRadius: 6,
                                            border: "1px dashed #bbb",
                                            color: "#888"
                                        }, children: "Waiting..." }) }, i));
                        }) }), me && (_jsxs(_Fragment, { children: [_jsx("hr", { style: { margin: "18px 0" } }), _jsxs("div", { style: { display: "flex", gap: 12 }, children: [_jsx("button", { onClick: onReady, children: isReady ? "Unready" : "Ready" }), pid === room.host_id && _jsx("button", { onClick: onStart, children: "Start Game" }), _jsx("button", { onClick: leave, children: "Leave Room" }), _jsx("button", { onClick: () => nav(`/player-setup/${me.player_id}`), style: { marginLeft: "auto" }, children: "View Player Info" })] })] }))] })] }));
}
