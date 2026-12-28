import { describe, expect, it } from 'vitest';
import { BOARD_D, BOARD_H, BOARD_W, POLYCUBES, normalizeCells, rotateCells, type Cell3 } from '../games/cubestack';

function key(c: Cell3): string {
  return `${c.x},${c.y},${c.z}`;
}

function sameShape(a: Cell3[], b: Cell3[]): boolean {
  const sa = new Set(a.map(key));
  const sb = new Set(b.map(key));
  if (sa.size !== sb.size) return false;
  for (const k of sa) if (!sb.has(k)) return false;
  return true;
}

describe('Cube Stack — Polycube Rotation & Board Integrity (CUBE-004)', () => {
  it('all polycubes have unique integer coordinates inside chamber bounds', () => {
    for (const shape of POLYCUBES) {
      const seen = new Set<string>();
      for (const c of shape.cells) {
        expect(Number.isInteger(c.x) && Number.isInteger(c.y) && Number.isInteger(c.z)).toBe(true);
        expect(c.x).toBeGreaterThanOrEqual(0);
        expect(c.y).toBeGreaterThanOrEqual(0);
        expect(c.z).toBeGreaterThanOrEqual(0);
        expect(c.x).toBeLessThan(BOARD_W);
        expect(c.y).toBeLessThan(BOARD_H);
        expect(c.z).toBeLessThan(BOARD_D);
        expect(seen.has(key(c))).toBe(false);
        seen.add(key(c));
      }
    }
  });

  it('90-degree rotations around X, Y, Z preserve cell count, uniqueness, and zero minima', () => {
    for (const shape of POLYCUBES) {
      for (const axis of ['x', 'y', 'z'] as const) {
        let current = normalizeCells(shape.cells);
        for (let step = 0; step < 4; step++) {
          current = rotateCells(current, axis);
          expect(current.length).toBe(shape.cells.length);
          const unique = new Set(current.map(key));
          expect(unique.size).toBe(shape.cells.length);
          expect(Math.min(...current.map((c) => c.x))).toBe(0);
          expect(Math.min(...current.map((c) => c.y))).toBe(0);
          expect(Math.min(...current.map((c) => c.z))).toBe(0);
        }
        // 4 quarter-turns must return to the normalized original shape
        expect(sameShape(current, normalizeCells(shape.cells))).toBe(true);
      }
    }
  });
});
