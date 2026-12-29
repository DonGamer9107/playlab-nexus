import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidZone, orbitSpeed, nextZone } from '../games/orbitRunner';

describe('Orbit Runner — Zone Validation (ORT-001)', () => {
  it('isValidZone accepts low', () => {
    expect(isValidZone('low' as any)).toBe(true);
  });

  it('isValidZone accepts mid', () => {
    expect(isValidZone('mid')).toBe(true);
  });

  it('isValidZone accepts high', () => {
    expect(isValidZone('high')).toBe(true);
  });

  it('isValidZone rejects invalid zone', () => {
    expect(isValidZone('orbit' as any)).toBe(false);
  });

  it('orbitSpeed returns correct speeds', () => {
    expect(orbitSpeed('low')).toBe(2);
    expect(orbitSpeed('mid')).toBe(1.5);
    expect(orbitSpeed('high')).toBe(1);
  });

  it('nextZone cycles low → mid → high → low', () => {
    expect(nextZone('low')).toBe('mid');
    expect(nextZone('mid')).toBe('high');
    expect(nextZone('high')).toBe('low');
  });
});