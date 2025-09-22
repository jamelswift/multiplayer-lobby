import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { getRoom } from "../api";
export default function PlayerSetup() {
    const nav = useNavigate();
    const { pid } = useParams();
    const [player, setPlayer] = useState(null);
    useEffect(() => {
        const roomId = history.state?.usr?.roomId || sessionStorage.getItem("roomId");
        (async () => {
            // quick search in all rooms (lightweight demo: we rely on last joined room id saved earlier)
            if (!roomId)
                return;
            const room = await getRoom(roomId);
            const p = room.players.find(p => p.player_id === pid);
            setPlayer(p ?? null);
        })();
    }, [pid]);
    if (!player)
        return _jsx("div", { style: { padding: 24 }, children: "Loading..." });
    return (_jsxs("div", { style: { padding: 24 }, children: [_jsxs("h1", { children: ["Player Name : ", player.name] }), _jsxs(Card, { children: [_jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }, children: [_jsxs("div", { children: [_jsx("strong", { children: "Occupation:" }), " ", player.info.occupation] }), _jsxs("div", { children: [_jsx("strong", { children: "Choose a Goal:" }), " ", player.info.goal.title] })] }), _jsxs("div", { style: { marginTop: 16 }, children: [_jsx("strong", { children: "Info:" }), _jsxs("div", { style: { marginLeft: 40, marginTop: 8 }, children: [_jsxs("div", { children: ["Income: \u0E3F", player.info.income.toLocaleString()] }), _jsxs("div", { children: ["Expenses: \u0E3F", player.info.expenses.toLocaleString()] }), _jsxs("div", { children: ["Debt: \u0E3F", player.info.debt.toLocaleString()] })] })] }), _jsxs("div", { style: { marginTop: 24 }, children: [_jsx("strong", { children: "Goal Details:" }), _jsx("p", { style: { marginLeft: 40 }, children: player.info.goal.description })] })] }), _jsx("div", { style: { marginTop: 16 }, children: _jsx("button", { onClick: () => nav(-1), children: "Confirm" }) })] }));
}
