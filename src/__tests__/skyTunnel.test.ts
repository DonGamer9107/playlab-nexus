import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidPolarity, laneFromPolarity, nextPolarity } from '../games/skyTunnel';

describe('Sky Tunnel — Flight Polarity & Lane Validation (SKY-001)', () => {
  it('isValidPolarity accepts north', () => {
    expect(isValidPolarity('north')).toBe(true);
  });

  it('isValidPolarity accepts south', () => {
    expect(isValidPolarity('south')).toBe(true);
  });

  it('isValidPolarity rejects invalid polarity', () => {
    expect(isValidPolarity('east' as any)).toBe(false);
  });

  it('laneFromPolarity maps north to lane 0', () => {
    expect(laneFromPolarity('north')).toBe(0);
  });

  it('laneFromPolarity maps south to lane 2', () => {
    expect(laneFromPolarity('south')).toBe(2);
  });

  it('nextPolarity toggles north to south', () => {
    expect(nextPolarity('north')).toBe('south');
  });

  it('nextPolarity toggles south to north', () => {
    expect(nextPolarity('south')).toBe('north');
  });
});