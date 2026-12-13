import assert from "node:assert/strict";
import { io, type Socket } from "socket.io-client";
import { EVENTS } from "@wiiwooh/shared";

const url = "http://localhost:3001";

/** Loose shape of every server ack; each field is optional because it depends on the event. */
type Reply = {
  ok?: boolean;
  error?: string;
  code?: string;
  hostToken?: string;
  playerId?: string;
  token?: string;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const emit = (s: Socket, ev: string, data: unknown) => new Promise<Reply>((res) => s.emit(ev, data, res));

const host = io(url);
const phone = io(url);
const got: [string, unknown][] = [];
host.on(EVENTS.inputPointer, (d: unknown) => got.push(["pointer", d]));
host.on(EVENTS.inputAction, (d: unknown) => got.push(["action", d]));

const created = await emit(host, EVENTS.roomCreate, {});
assert.ok(created.ok && created.code, "room created");
const joined = await emit(phone, EVENTS.playerJoin, { roomCode: created.code, name: "Ada", color: "sky" });
assert.ok(joined.ok, "phone joined");

assert.equal((await emit(host, EVENTS.roomStart, { game: "fruit-slash" })).error, "players_not_ready");
await emit(phone, EVENTS.playerStatus, { motionReady: true, portrait: false });
assert.ok((await emit(host, EVENTS.roomStart, { game: "fruit-slash" })).ok, "start ok");
await wait(3300); // countdown

phone.emit(EVENTS.inputPointer, { x: 0.2, y: -0.1 });
phone.emit(EVENTS.inputAction, { kind: "fire", seq: 1, x: 0.1, y: 0.2 });
phone.emit(EVENTS.inputAction, { kind: "fire", seq: 1, x: 0.1, y: 0.2 }); // duplicate
await wait(300);
assert.equal(got.filter((g) => g[0] === "pointer").length, 1, "pointer relayed");
assert.equal(got.filter((g) => g[0] === "action").length, 1, "duplicate fire dropped");

assert.equal((await emit(phone, EVENTS.roomStart, { game: "fruit-slash" })).error, "not_host");
assert.ok(
  (await emit(host, EVENTS.gameResult, { results: [{ playerId: joined.playerId, score: 10, disconnected: false }] })).ok,
);
assert.ok((await emit(host, EVENTS.roomBackToLobby, {})).ok);
phone.disconnect();
await wait(200);

const phone2 = io(url);
const again = await emit(phone2, EVENTS.playerJoin, {
  roomCode: created.code,
  name: "x",
  color: "pink",
  token: joined.token,
});
assert.equal(again.playerId, joined.playerId, "token reclaims the same slot");

console.log("✅ smoke test passed");
process.exit(0);
