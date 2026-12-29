import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidDirection, gravityVector, oppositeDirection } from '../games/gravityLab';

describe('Gravity Lab — Direction Validation (GRV-001)', () => {
  it('isValidDirection accepts up', () => {
    expect(isValidDirection('up')).toBe(true);
  });

  it('isValidDirection accepts down', () => {
    expect(isValidDirection('down')).toBe(true);
  });

  it('isValidDirection accepts left', () => {
    expect(isValidDirection('left')).toBe(true);
  });

  it('isValidDirection accepts right', () => {
    expect(isValidDirection('right')).toBe(true);
  });

  it('isValidDirection accepts forward', () => {
    expect(isValidDirection('forward')).toBe(true);
  });

  it('isValidDirection accepts backward', () => {
    expect(isValidDirection('backward')).toBe(true);
  });

  it('isValidDirection rejects invalid direction', () => {
    expect(isValidDirection('forwardwards' as any)).toBe(false);
  });

  it('gravityVector returns correct vectors', () => {
    expect(gravityVector('up')).toEqual([0, 1, 0]);
    expect(gravityVector('down')).toEqual([0, -1, 0]);
    expect(gravityVector('left')).toEqual([-1, 0, 0]);
    expect(gravityVector('right')).toEqual([1, 0, 0]);
    expect(gravityVector('forward')).toEqual([0, 0, 1]);
    expect(gravityVector('backward')).toEqual([0, 0, -1]);
  });

  it('oppositeDirection computes opposites', () => {
    expect(oppositeDirection('up')).toBe('down');
    expect(oppositeDirection('down')).toBe('up');
    expect(oppositeDirection('left')).toBe('right');
    expect(oppositeDirection('right')).toBe('left');
    expect(oppositeDirection('forward')).toBe('backward');
    expect(oppositeDirection('backward')).toBe('forward');
  });
});