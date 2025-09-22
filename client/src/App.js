import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HostRoom from "./pages/HostRoom";
import Lobby from "./pages/Lobby";
import PlayerSetup from "./pages/PlayerSetup";
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/host", element: _jsx(HostRoom, {}) }), _jsx(Route, { path: "/lobby/:id", element: _jsx(Lobby, {}) }), _jsx(Route, { path: "/player-setup/:pid", element: _jsx(PlayerSetup, {}) })] }) }));
}
