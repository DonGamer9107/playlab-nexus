import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidTidalState, validateTidalPosition } from '../games/tideline';

describe('Tideline — Tidal State & Position Validation (TIDL-001)', () => {
  it('isValidTidalState accepts low', () => {
    expect(isValidTidalState('low')).toBe(true);
  });

  it('isValidTidalState accepts mid', () => {
    expect(isValidTidalState('mid')).toBe(true);
  });

  it('isValidTidalState accepts high', () => {
    expect(isValidTidalState('high')).toBe(true);
  });

  it('isValidTidalState rejects invalid zone', () => {
    expect(isValidTidalState('deep' as any)).toBe(false);
  });

  it('validateTidalPosition accepts valid coords', () => {
    expect(validateTidalPosition(0, 0, 0)).toBe(true);
    expect(validateTidalPosition(1, 2, 3)).toBe(true);
  });

  it('validateTidalPosition rejects negative coords', () => {
    expect(validateTidalPosition(-1, 0, 0)).toBe(false);
    expect(validateTidalPosition(0, -1, 0)).toBe(false);
    expect(validateTidalPosition(0, 0, -1)).toBe(false);
  });
});