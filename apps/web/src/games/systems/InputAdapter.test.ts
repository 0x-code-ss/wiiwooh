import { describe, expect, it } from "vitest";
import { InputAdapter } from "./InputAdapter";

const fire = (playerId: string, seq: number) =>
  ({ playerId, kind: "fire", seq, x: 0, y: 0 }) as const;

describe("InputAdapter", () => {
  it("keeps only the latest pointer per player", () => {
    const a = new InputAdapter(() => 0);
    a.pushPointer({ playerId: "p1", x: 0.1, y: 0.1 });
    a.pushPointer({ playerId: "p1", x: 0.9, y: -0.5 });
    expect(a.getPointer("p1")).toMatchObject({ x: 0.9, y: -0.5 });
  });

  it("drops duplicate and out-of-order actions", () => {
    const a = new InputAdapter();
    expect(a.pushAction(fire("p1", 1))).toBe(true);
    expect(a.pushAction(fire("p1", 1))).toBe(false); // duplicate
    expect(a.pushAction(fire("p1", 3))).toBe(true);
    expect(a.pushAction(fire("p1", 2))).toBe(false); // late
    expect(a.drainActions().map((x) => x.seq)).toEqual([1, 3]);
  });

  it("tracks seq per player independently", () => {
    const a = new InputAdapter();
    a.pushAction(fire("p1", 5));
    expect(a.pushAction(fire("p2", 1))).toBe(true);
  });

  it("drain empties the queue", () => {
    const a = new InputAdapter();
    a.pushAction(fire("p1", 1));
    a.drainActions();
    expect(a.drainActions()).toEqual([]);
  });

  it("removePlayer lets a reloaded phone start seq from 0 again", () => {
    const a = new InputAdapter();
    a.pushAction(fire("p1", 10));
    a.removePlayer("p1");
    expect(a.pushAction(fire("p1", 0))).toBe(true);
  });

  it("marks pointers stale after 500 ms", () => {
    let t = 0;
    const a = new InputAdapter(() => t);
    a.pushPointer({ playerId: "p1", x: 0, y: 0 });
    t = 400;
    expect(a.isStale("p1")).toBe(false);
    t = 600;
    expect(a.isStale("p1")).toBe(true);
  });
});
