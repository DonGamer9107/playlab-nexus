import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidRotationDirection, stepRotation, validateRotationStep } from '../games/mazeMorph';

describe('Maze Morph — Rotation Direction & Step Validation (MAZE-001)', () => {
  it('isValidRotationDirection accepts clockwise', () => {
    expect(isValidRotationDirection('clockwise')).toBe(true);
  });

  it('isValidRotationDirection accepts counterclockwise', () => {
    expect(isValidRotationDirection('counterclockwise')).toBe(true);
  });

  it('isValidRotationDirection rejects invalid direction', () => {
    expect(isValidRotationDirection('forward' as any)).toBe(false);
  });

  it('stepRotation moves clockwise', () => {
    expect(stepRotation(0, 'clockwise')).toBe(1);
    expect(stepRotation(1, 'clockwise')).toBe(2);
    expect(stepRotation(3, 'clockwise')).toBe(0);
  });

  it('stepRotation moves counterclockwise', () => {
    expect(stepRotation(0, 'counterclockwise')).toBe(3);
    expect(stepRotation(1, 'counterclockwise')).toBe(0);
    expect(stepRotation(3, 'counterclockwise')).toBe(2);
  });

  it('validateRotationStep accepts valid steps', () => {
    expect(validateRotationStep(0)).toBe(true);
    expect(validateRotationStep(2)).toBe(true);
  });

  it('validateRotationStep rejects invalid steps', () => {
    expect(validateRotationStep(-1)).toBe(false);
    expect(validateRotationStep(4)).toBe(false);
  });
});