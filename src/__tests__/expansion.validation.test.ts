import { describe, expect, it } from 'vitest';
import { validateGameModule, validateExpansionModule, getModuleFactory } from '../services/moduleRegistry';

describe('Module Registry — Expansion Validation (REG-001)', () => {
  // Validate that all registered modules conform to the GameModule contract
  it('validateGameModule checks all required methods exist', async () => {
    const factory = getModuleFactory('bounce' as 'bounce');
    const module = await factory();
    expect(validateGameModule(module)).toBe(true);
  });

  // Validate expansion modules map to valid TrialIds
  it('validateExpansionModule checks TrialId validity + methods', async () => {
    const module = await getModuleFactory('circuit' as 'bounce')();
    expect(validateExpansionModule(module, 'bounce')).toBe(true);
  });

  it('validateExpansionModule works with driftcity', async () => {
    const module = await getModuleFactory('driftcity' as 'driftcity')();
    expect(validateExpansionModule(module, 'driftcity')).toBe(true);
  });

  // Test getModuleFactory returns a valid factory
  it('getModuleFactory returns a valid factory for known trialIds', () => {
    const factory = getModuleFactory('bounce' as 'bounce');
    expect(typeof factory).toBe('function');
  });

  it('getModuleFactory returns a valid factory for expansion trialIds', () => {
    const factory = getModuleFactory('circuit' as 'bounce');
    expect(typeof factory).toBe('function');
  });

  // Test all 6 valid TrialIds have factories
  it('all 6 TrialIds have module factories', () => {
    const trialIds: ('bounce' | 'driftcity' | 'skybound' | 'loopline' | 'cubestack' | 'zombies')[] = [
      'bounce', 'driftcity', 'skybound', 'loopline', 'cubestack', 'zombies'
    ];
    trialIds.forEach(trialId => {
      const factory = getModuleFactory(trialId);
      expect(typeof factory).toBe('function');
    });
  });
});