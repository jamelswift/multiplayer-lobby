import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import router from "./routes";
import { initSocket } from "./socket";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ ok: true, service: "lobby-server" }));
app.use("/api", router);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
initSocket(io);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
