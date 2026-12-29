import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidShadowDirection, stepShadowPosition } from '../games/shadowCourier';

describe('Shadow Courier — Direction & Step Validation (SHAD-001)', () => {
  it('isValidShadowDirection accepts north', () => {
    expect(isValidShadowDirection('north')).toBe(true);
  });

  it('isValidShadowDirection accepts south', () => {
    expect(isValidShadowDirection('south')).toBe(true);
  });

  it('isValidShadowDirection accepts east', () => {
    expect(isValidShadowDirection('east')).toBe(true);
  });

  it('isValidShadowDirection accepts west', () => {
    expect(isValidShadowDirection('west')).toBe(true);
  });

  it('isValidShadowDirection rejects invalid direction', () => {
    expect(isValidShadowDirection('up' as any)).toBe(false);
  });

  it('stepShadowPosition moves north', () => {
    const [x, y, z] = stepShadowPosition(1, 0, 2, 'north');
    expect(x).toBe(1);
    expect(y).toBe(0);
    expect(z).toBe(1);
  });

  it('stepShadowPosition moves south', () => {
    const [x, y, z] = stepShadowPosition(1, 0, 2, 'south');
    expect(x).toBe(1);
    expect(y).toBe(0);
    expect(z).toBe(3);
  });

  it('stepShadowPosition moves east', () => {
    const [x, y, z] = stepShadowPosition(1, 0, 2, 'east');
    expect(x).toBe(2);
    expect(y).toBe(0);
    expect(z).toBe(2);
  });

  it('stepShadowPosition moves west', () => {
    const [x, y, z] = stepShadowPosition(1, 0, 2, 'west');
    expect(x).toBe(0);
    expect(y).toBe(0);
    expect(z).toBe(2);
  });

  it('stepShadowPosition clamps at zero', () => {
    const [x, y, z] = stepShadowPosition(0, 0, 0, 'west');
    expect(x).toBe(0);
  });
});