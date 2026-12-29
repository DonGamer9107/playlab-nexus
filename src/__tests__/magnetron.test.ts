import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidPolarity, magneticForce } from '../games/magnetron';

describe('Magnetron — Polarity & Force Validation (MAG-001)', () => {
  it('isValidPolarity accepts north', () => {
    expect(isValidPolarity('north')).toBe(true);
  });

  it('isValidPolarity accepts south', () => {
    expect(isValidPolarity('south')).toBe(true);
  });

  it('isValidPolarity rejects invalid polarity', () => {
    expect(isValidPolarity('east' as any)).toBe(false);
  });

  it('magneticForce attracts opposite polarities', () => {
    expect(magneticForce('north', 'south')).toBe('attract');
    expect(magneticForce('south', 'north')).toBe('attract');
  });

  it('magneticForce repels same polarities', () => {
    expect(magneticForce('north', 'north')).toBe('repel');
    expect(magneticForce('south', 'south')).toBe('repel');
  });
});