import type { ActionRelay, PointerRelay } from "@wiiwooh/shared";

export type PointerState = { x: number; y: number; t: number };

const MAX_QUEUE = 64; // safety cap if a scene stops draining
const STALE_MS = 500; // pointer older than this = phone paused / lost

export class InputAdapter {
  private pointers = new Map<string, PointerState>();
  private lastSeq = new Map<string, number>();
  private queue: ActionRelay[] = [];

    private now: () => number;

  constructor(now: () => number = () => performance.now()) {
    this.now = now;
  }

  /** Continuous input: keep only the newest value per player. */
  pushPointer(p: PointerRelay): void {
    this.pointers.set(p.playerId, { x: p.x, y: p.y, t: this.now() });
  }

  /** Discrete input: queue once per seq. Returns false for duplicates / out-of-order. */
  pushAction(a: ActionRelay): boolean {
    const last = this.lastSeq.get(a.playerId) ?? -Infinity;
    if (a.seq <= last) return false;
    this.lastSeq.set(a.playerId, a.seq);
    this.queue.push(a);
    if (this.queue.length > MAX_QUEUE) this.queue.shift();
    return true;
  }

  getPointer(playerId: string): PointerState | undefined {
    return this.pointers.get(playerId);
  }

  isStale(playerId: string): boolean {
    const p = this.pointers.get(playerId);
    return !p || this.now() - p.t > STALE_MS;
  }

  /** Scenes call this once per frame and handle every action returned. */
  drainActions(): ActionRelay[] {
    const out = this.queue;
    this.queue = [];
    return out;
  }

  /** Player left or rejoined: forget their pointer and seq history. */
  removePlayer(playerId: string): void {
    this.pointers.delete(playerId);
    this.lastSeq.delete(playerId);
    this.queue = this.queue.filter((a) => a.playerId !== playerId);
  }

  /** New game: clear everything. */
  reset(): void {
    this.pointers.clear();
    this.lastSeq.clear();
    this.queue = [];
  }
}

/** One shared instance for the host page; scenes read from it, the socket hook writes to it. */
export const inputAdapter = new InputAdapter();
