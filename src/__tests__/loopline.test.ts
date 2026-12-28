import { describe, expect, it } from 'vitest';
import { ROOMS, type GridPos, type RoomDef } from '../games/loopline';

function posKey(p: GridPos): string {
  return `${p.x},${p.y}`;
}

function bfsDistance(room: RoomDef, from: GridPos, to: GridPos, openAllGates: boolean): number | null {
  const blocked = new Set(room.walls.map(posKey));
  if (!openAllGates) {
    for (const g of room.gates) blocked.add(posKey(g.pos));
  }
  const visited = new Set<string>([posKey(from)]);
  const queue: { pos: GridPos; dist: number }[] = [{ pos: from, dist: 0 }];
  const dirs = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.pos.x === to.x && cur.pos.y === to.y) return cur.dist;
    for (const d of dirs) {
      const next = { x: cur.pos.x + d.x, y: cur.pos.y + d.y };
      const k = posKey(next);
      if (next.x < 0 || next.y < 0 || next.x >= room.size || next.y >= room.size) continue;
      if (blocked.has(k) || visited.has(k)) continue;
      visited.add(k);
      queue.push({ pos: next, dist: cur.dist + 1 });
    }
  }
  return null;
}

describe('Loopline — Room Integrity & Solvability Proofs (LOOP-005 / LOOP-010)', () => {
  it('defines exactly 8 authored rooms in teaching sequence', () => {
    expect(ROOMS.length).toBe(8);
    expect(ROOMS.map((r) => r.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('every room has valid bounds, non-overlapping key tiles, and declared gate switches', () => {
    for (const room of ROOMS) {
      const wallSet = new Set(room.walls.map(posKey));
      expect(wallSet.has(posKey(room.start))).toBe(false);
      expect(wallSet.has(posKey(room.exit))).toBe(false);
      expect(room.actionLimit).toBeGreaterThan(0);
      expect(room.maxEchoes).toBeGreaterThanOrEqual(1);

      const switchIds = new Set(room.switches.map((s) => s.id));
      for (const s of room.switches) {
        expect(wallSet.has(posKey(s.pos))).toBe(false);
        expect(s.pos.x).toBeGreaterThanOrEqual(0);
        expect(s.pos.y).toBeGreaterThanOrEqual(0);
        expect(s.pos.x).toBeLessThan(room.size);
        expect(s.pos.y).toBeLessThan(room.size);
      }
      for (const g of room.gates) {
        for (const req of g.requires) {
          expect(switchIds.has(req)).toBe(true);
        }
      }
    }
  });

  it('every switch and exit is reachable within the room action limit (when required gates open)', () => {
    for (const room of ROOMS) {
      const exitDist = bfsDistance(room, room.start, room.exit, true);
      expect(exitDist, `Room ${room.id} (${room.name}) exit unreachable`).not.toBeNull();
      expect(exitDist!).toBeLessThanOrEqual(room.actionLimit);

      for (const s of room.switches) {
        const swDist = bfsDistance(room, room.start, s.pos, true);
        expect(swDist, `Room ${room.id} switch ${s.id} unreachable`).not.toBeNull();
        expect(swDist!).toBeLessThanOrEqual(room.actionLimit);
      }

      if (room.gates.length > 0) {
        // Negative check: exit must NOT be trivially reachable with all gates closed
        const closedDist = bfsDistance(room, room.start, room.exit, false);
        expect(closedDist, `Room ${room.id} gates can be bypassed without switches`).toBeNull();
      }
    }
  });
});
