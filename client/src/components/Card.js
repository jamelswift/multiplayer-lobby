import { jsx as _jsx } from "react/jsx-runtime";
export default function Card({ children }) {
    return (_jsx("div", { style: {
            background: "#eee",
            padding: 24,
            borderRadius: 8,
            maxWidth: 680,
            margin: "0 auto"
        }, children: children }));
}
