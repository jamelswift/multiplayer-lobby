import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
export function Field({ label, children }) {
    return (_jsxs("div", { style: { display: "flex", gap: 16, alignItems: "center", margin: "10px 0" }, children: [_jsxs("div", { style: { width: 120, textAlign: "right" }, children: [label, ":"] }), _jsx("div", { children: children })] }));
}
