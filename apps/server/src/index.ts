import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { MAX_PLAYERS } from "@wiiwooh/shared";
import { Rooms } from "./rooms";
import { registerHandlers } from "./socket";

const app = express();
app.get("/health", (_req, res) => res.json({ ok: true, maxPlayers: MAX_PLAYERS }));

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: true } });
registerHandlers(io, new Rooms());

import { getLanIp } from "./network";

app.get("/api/network", (_req, res) => {
  res.json({ ip: getLanIp() });
});

httpServer.listen(3001, () => console.log("server on http://localhost:3001"));
