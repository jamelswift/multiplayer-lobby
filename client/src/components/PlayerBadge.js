import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function PlayerBadge({ p }) {
    return (_jsxs("div", { style: {
            background: "#fff",
            borderRadius: 6,
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid #ddd"
        }, children: [_jsxs("div", { children: [_jsx("strong", { children: p.name }), " ", _jsxs("span", { style: { opacity: .7 }, children: ["(", p.info.occupation, ")"] })] }), _jsxs("div", { style: { fontSize: 12 }, children: [_jsx("span", { style: {
                            display: "inline-block",
                            width: 10, height: 10, borderRadius: "50%",
                            background: p.online ? "limegreen" : "gray",
                            marginRight: 6
                        } }), p.online ? "online" : "offline", " ", p.ready ? " | ready" : ""] })] }));
}
