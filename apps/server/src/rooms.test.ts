import { describe, expect, it } from "vitest";
import { joinRoom, Rooms, startBlocker } from "./rooms";

const mk = () => new Rooms().create("host1");
const join = (room: ReturnType<typeof mk>, name: string, color: "orange" | "sky" | "green" | "pink", token?: string) =>
  joinRoom(room, { name, color, token }, `s-${name}`);

describe("rooms", () => {
  it("makes 4-letter codes without I or O", () => {
    expect(mk().code).toMatch(/^[A-HJ-NP-Z]{4}$/);
  });
  it("rejects a taken colour and a 5th player", () => {
    const r = mk();
    expect(join(r, "a", "sky").ok).toBe(true);
    expect(join(r, "b", "sky")).toEqual({ ok: false, error: "color_taken" });
    join(r, "b", "orange"); join(r, "c", "green"); join(r, "d", "pink");
    expect(join(r, "e", "sky")).toMatchObject({ ok: false });
  });
  it("reclaims the same slot by token", () => {
    const r = mk();
    const a = join(r, "a", "sky");
    if (!a.ok) throw new Error();
    a.player.connected = false;
    const again = join(r, "x", "pink", a.player.token);
    expect(again.ok && again.player.id).toBe(a.player.id);
    expect(a.player.connected).toBe(true);
  });
  it("blocks Start until connected players are motion ready", () => {
    const r = mk();
    expect(startBlocker(r)).toBe("no_players");
    const a = join(r, "a", "sky");
    if (!a.ok) throw new Error();
    expect(startBlocker(r)).toBe("players_not_ready");
    a.player.motionReady = true;
    expect(startBlocker(r)).toBeNull();
  });
});
