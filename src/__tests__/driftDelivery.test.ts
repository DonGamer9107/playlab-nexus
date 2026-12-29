import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidVehicle, topSpeed, driftMultiplier } from '../games/driftDelivery';

describe('Drift Delivery — Vehicle Validation (DRF-001)', () => {
  it('isValidVehicle accepts GTR', () => {
    expect(isValidVehicle('GTR')).toBe(true);
  });

  it('isValidVehicle accepts Hypercar', () => {
    expect(isValidVehicle('Hypercar')).toBe(true);
  });

  it('isValidVehicle accepts SUV', () => {
    expect(isValidVehicle('SUV')).toBe(true);
  });

  it('isValidVehicle accepts Muscle', () => {
    expect(isValidVehicle('Muscle')).toBe(true);
  });

  it('isValidVehicle rejects invalid type', () => {
    expect(isValidVehicle('Convertible' as any)).toBe(false);
  });

  it('topSpeed returns correct speeds', () => {
    expect(topSpeed('GTR')).toBe(280);
    expect(topSpeed('Hypercar')).toBe(320);
    expect(topSpeed('SUV')).toBe(200);
    expect(topSpeed('Muscle')).toBe(240);
  });

  it('driftMultiplier returns correct multipliers', () => {
    expect(driftMultiplier('GTR')).toBe(1.5);
    expect(driftMultiplier('Hypercar')).toBe(1.8);
    expect(driftMultiplier('SUV')).toBe(1.2);
    expect(driftMultiplier('Muscle')).toBe(1.4);
  });
});