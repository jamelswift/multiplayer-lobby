import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HostRoom from "./pages/HostRoom";
import Lobby from "./pages/Lobby";
import PlayerSetup from "./pages/PlayerSetup";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/host" element={<HostRoom/>}/>
        <Route path="/lobby/:id" element={<Lobby/>}/>
        <Route path="/player-setup/:pid" element={<PlayerSetup/>}/>
      </Routes>
    </BrowserRouter>
  );
}
