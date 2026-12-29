import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidPortalDirection, canReachDestination } from '../games/portalCourier';

describe('Portal Courier — Direction & Reachability Validation (PORTAL-001)', () => {
  it('isValidPortalDirection accepts north', () => {
    expect(isValidPortalDirection('north')).toBe(true);
  });

  it('isValidPortalDirection accepts south', () => {
    expect(isValidPortalDirection('south')).toBe(true);
  });

  it('isValidPortalDirection accepts east', () => {
    expect(isValidPortalDirection('east')).toBe(true);
  });

  it('isValidPortalDirection accepts west', () => {
    expect(isValidPortalDirection('west')).toBe(true);
  });

  it('isValidPortalDirection rejects invalid direction', () => {
    expect(isValidPortalDirection('up' as any)).toBe(false);
  });

  it('canReachDestination with direct path', () => {
    const portals = [{ from: [0, 0, 0] as [number, number, number], to: [5, 0, 0] as [number, number, number] }, { from: [5, 0, 0] as [number, number, number], to: [0, 0, 0] as [number, number, number] }];
    expect(canReachDestination(0, 0, 0, 5, 0, 0, portals)).toBe(true);
  });

  it('canReachDestination with longer path', () => {
    const portals = [{ from: [0, 0, 0] as [number, number, number], to: [2, 0, 0] as [number, number, number] }, { from: [2, 0, 0] as [number, number, number], to: [5, 0, 0] as [number, number, number] }];
    expect(canReachDestination(0, 0, 0, 5, 0, 0, portals)).toBe(true);
  });

  it('canReachDestination returns false beyond max steps', () => {
    const portals = [{ from: [10, 0, 0] as [number, number, number], to: [11, 0, 0] as [number, number, number] }];
    expect(canReachDestination(0, 0, 0, 5, 0, 0, portals, 3)).toBe(false);
  });
});