import { beforeEach, describe, expect, it } from 'vitest';
import { ProfileService } from '../services/profile';
import type { TrialResult } from '../types';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
    get length() {
      return store.size;
    },
    key: (i: number) => Array.from(store.keys())[i] ?? null,
  } as Storage;
}

const sampleWin = (overrides: Partial<TrialResult> = {}): TrialResult => ({
  attemptId: 'sky-test-1',
  gameId: 'skybound',
  completed: true,
  score: 950,
  durationMs: 42000,
  medal: 'gold',
  collectiblesFound: 3,
  collectiblesTotal: 3,
  optionalObjectives: ['zero_falls'],
  deathsOrFalls: 0,
  completedAt: 1735390000000,
  ...overrides,
});

describe('ProfileService — Save v2, Migration & Reward Integrity (SAVE-003 / REWARD-002)', () => {
  beforeEach(() => {
    const mem = createMemoryStorage();
    Object.defineProperty(globalThis, 'localStorage', { value: mem, configurable: true });
  });

  it('creates a valid default v2 profile on fresh boot', () => {
    const svc = new ProfileService();
    const p = svc.get();
    expect(p.schemaVersion).toBe(2);
    expect(p.playerLevel).toBe(1);
    expect(svc.getFragmentCount()).toBe(0);
  });

  it('migrates legacy v1 save into v2 cleanly', () => {
    localStorage.setItem(
      'playlab_nexus_profile_v1',
      JSON.stringify({
        schemaVersion: 1,
        playerId: 'legacy-1',
        displayName: 'Pilot',
        playerLevel: 3,
        xp: 40,
        labTokens: 85,
        fragments: { skybound: true, loopline: false, cubestack: false },
      })
    );
    const svc = new ProfileService();
    expect(svc.get().schemaVersion).toBe(2);
    expect(svc.get().displayName).toBe('Pilot');
    expect(svc.get().fragments.skybound).toBe(true);
    expect(localStorage.getItem('playlab_nexus_profile_v2')).not.toBeNull();
  });

  it('recovers from corrupt primary save using backup snapshot', () => {
    const first = new ProfileService();
    first.setDisplayName('BackupHero');
    localStorage.setItem('playlab_nexus_profile_v2', '{corrupt-json!!!');

    const recovered = new ProfileService();
    expect(recovered.get().displayName).toBe('BackupHero');
  });

  it('prevents duplicate attempt rewards and double fragments even after reload', () => {
    const svc = new ProfileService();
    const r1 = svc.submitTrialResult(sampleWin({ attemptId: 'att-001' }));
    expect(r1.fragmentGranted).toBe(true);
    expect(r1.xpEarned).toBeGreaterThan(0);

    // Same attemptId in same session
    const r2 = svc.submitTrialResult(sampleWin({ attemptId: 'att-001' }));
    expect(r2.fragmentGranted).toBe(false);
    expect(r2.xpEarned).toBe(0);

    // Same attemptId after simulated reload
    const reloaded = new ProfileService();
    const r3 = reloaded.submitTrialResult(sampleWin({ attemptId: 'att-001' }));
    expect(r3.fragmentGranted).toBe(false);
    expect(r3.xpEarned).toBe(0);

    // New attemptId still cannot grant a second fragment
    const r4 = reloaded.submitTrialResult(sampleWin({ attemptId: 'att-002', score: 980 }));
    expect(r4.fragmentGranted).toBe(false);
    expect(reloaded.getFragmentCount()).toBe(1);
  });

  it('reports save failure honestly when localStorage.setItem throws', () => {
    const broken = createMemoryStorage();
    broken.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    Object.defineProperty(globalThis, 'localStorage', { value: broken, configurable: true });
    const svc = new ProfileService();
    const ok = svc.save();
    expect(ok).toBe(false);
    expect(svc.lastSaveOk).toBe(false);
    expect(svc.lastSaveError).toContain('QuotaExceededError');
  });
});
