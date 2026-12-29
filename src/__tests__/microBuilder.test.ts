import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidPlatform, platformCost, maxPlatforms } from '../games/microBuilder';

describe('Micro Builder — Platform Validation (MB-001)', () => {
  it('isValidPlatform accepts static', () => {
    expect(isValidPlatform('static')).toBe(true);
  });

  it('isValidPlatform accepts moving', () => {
    expect(isValidPlatform('moving')).toBe(true);
  });

  it('isValidPlatform accepts rotating', () => {
    expect(isValidPlatform('rotating')).toBe(true);
  });

  it('isValidPlatform accepts breakable', () => {
    expect(isValidPlatform('breakable')).toBe(true);
  });

  it('isValidPlatform rejects invalid type', () => {
    expect(isValidPlatform('floating' as any)).toBe(false);
  });

  it('platformCost returns correct costs', () => {
    expect(platformCost('static')).toBe(10);
    expect(platformCost('moving')).toBe(25);
    expect(platformCost('rotating')).toBe(30);
    expect(platformCost('breakable')).toBe(15);
  });

  it('maxPlatforms returns 10', () => {
    expect(maxPlatforms()).toBe(10);
  });
});