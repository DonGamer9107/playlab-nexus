import {
  ACHIEVEMENTS,
  type AvatarAccessory,
  type GraphicsQuality,
  type Medal,
  type PlayerProfile,
  type ProfileSettings,
  type RewardBreakdown,
  TRIAL_MANIFESTS,
  type TrialId,
  type TrialRecord,
  type TrialResult,
} from '../types';

const STORAGE_KEY = 'playlab_nexus_profile_v2';
const BACKUP_STORAGE_KEY = 'playlab_nexus_profile_v2_backup';
const LEGACY_STORAGE_KEY = 'playlab_nexus_profile_v1';
const SCHEMA_VERSION = 2;
const MAX_ATTEMPT_IDS = 100;
const MEDAL_RANK: Record<Medal, number> = { none: 0, bronze: 1, silver: 2, gold: 3 };
export const CORE_TRIAL_IDS: TrialId[] = ['skybound', 'loopline', 'cubestack'];
export const ALL_TRIAL_IDS: TrialId[] = ['skybound', 'loopline', 'cubestack', 'bounce', 'driftcity', 'zombies'];

export const AVATAR_COLORS = [
  { id: 'cyan', label: 'Nexus Cyan', hex: '#22d3ee' },
  { id: 'violet', label: 'Echo Violet', hex: '#a78bfa' },
  { id: 'gold', label: 'Solar Gold', hex: '#fbbf24' },
  { id: 'emerald', label: 'Pulse Mint', hex: '#34d399' },
  { id: 'coral', label: 'Nova Coral', hex: '#fb7185' },
  { id: 'slate', label: 'Orbital White', hex: '#e2e8f0' },
];

export const AVATAR_ACCESSORIES: { id: AvatarAccessory; label: string; cost: number }[] = [
  { id: 'none', label: 'Standard', cost: 0 },
  { id: 'visor', label: 'Pulse Visor', cost: 0 },
  { id: 'wings', label: 'Aero Fins', cost: 40 },
  { id: 'cape', label: 'Signal Cape', cost: 60 },
  { id: 'halo', label: 'Core Halo', cost: 100 },
];

function createEmptyRecord(): TrialRecord {
  return {
    completed: false,
    bestScore: 0,
    bestTimeMs: null,
    bestMedal: 'none',
    bestCollectibles: 0,
    bestLoops: null,
    bestMoves: null,
    attempts: 0,
    lastPlayedAt: null,
  };
}

function defaultSettings(): ProfileSettings {
  return {
    masterVolume: 0.7,
    musicVolume: 0.45,
    sfxVolume: 0.85,
    muted: false,
    graphicsQuality: 'high',
    cameraSensitivity: 1.0,
    invertY: false,
    reducedMotion: false,
  };
}

export function createDefaultProfile(): PlayerProfile {
  return {
    schemaVersion: SCHEMA_VERSION,
    playerId: `nx-${Math.random().toString(36).slice(2, 10)}`,
    displayName: 'Explorer',
    introSeen: false,
    nexusRestored: false,
    playerLevel: 1,
    xp: 0,
    labTokens: 20,
    fragments: { skybound: false, loopline: false, cubestack: false, bounce: false, driftcity: false, zombies: false },
    trialRecords: {
      skybound: createEmptyRecord(),
      loopline: createEmptyRecord(),
      cubestack: createEmptyRecord(),
      bounce: createEmptyRecord(),
      driftcity: createEmptyRecord(),
      zombies: createEmptyRecord(),
    },
    achievements: [],
    processedAttemptIds: [],
    cosmetics: {
      color: '#22d3ee',
      accessory: 'visor',
      unlockedColors: AVATAR_COLORS.map((c) => c.hex),
      unlockedAccessories: ['none', 'visor'],
    },
    settings: defaultSettings(),
    recentGames: [],
  };
}

function clamp(n: number, min: number, max: number, fallback: number): number {
  return typeof n === 'number' && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

function validateRecord(raw: unknown): TrialRecord {
  const base = createEmptyRecord();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<TrialRecord>;
  const medal: Medal = r.bestMedal && r.bestMedal in MEDAL_RANK ? r.bestMedal : 'none';
  return {
    completed: Boolean(r.completed),
    bestScore: clamp(r.bestScore ?? 0, 0, 1_000_000, 0),
    bestTimeMs: typeof r.bestTimeMs === 'number' && Number.isFinite(r.bestTimeMs) && r.bestTimeMs > 0 ? r.bestTimeMs : null,
    bestMedal: medal,
    bestCollectibles: clamp(r.bestCollectibles ?? 0, 0, 99, 0),
    bestLoops: typeof r.bestLoops === 'number' && Number.isFinite(r.bestLoops) ? r.bestLoops : null,
    bestMoves: typeof r.bestMoves === 'number' && Number.isFinite(r.bestMoves) ? r.bestMoves : null,
    attempts: clamp(r.attempts ?? 0, 0, 99999, 0),
    lastPlayedAt: typeof r.lastPlayedAt === 'number' && Number.isFinite(r.lastPlayedAt) ? r.lastPlayedAt : null,
  };
}

export class ProfileService {
  private profile: PlayerProfile;
  private submittedRunKeys = new Set<string>();
  public lastSaveOk = true;
  public lastSaveError: string | null = null;

  constructor() {
    this.profile = this.load();
    for (const id of this.profile.processedAttemptIds ?? []) {
      this.submittedRunKeys.add(id);
    }
  }

  private parseProfile(rawStr: string | null): PlayerProfile | null {
    if (!rawStr) return null;
    try {
      const parsed = JSON.parse(rawStr) as Partial<PlayerProfile>;
      if (!parsed || typeof parsed !== 'object') return null;
      const base = createDefaultProfile();
      const s = (parsed.settings ?? {}) as Partial<ProfileSettings>;
      const validQuality: GraphicsQuality =
        s.graphicsQuality === 'low' || s.graphicsQuality === 'medium' || s.graphicsQuality === 'high'
          ? s.graphicsQuality
          : 'high';
      const cos = (parsed.cosmetics ?? {}) as Partial<PlayerProfile['cosmetics']>;
      const unlockedAcc = Array.isArray(cos.unlockedAccessories)
        ? cos.unlockedAccessories.filter((a): a is AvatarAccessory =>
            AVATAR_ACCESSORIES.some((def) => def.id === a)
          )
        : base.cosmetics.unlockedAccessories;
      if (!unlockedAcc.includes('none')) unlockedAcc.push('none');
      if (!unlockedAcc.includes('visor')) unlockedAcc.push('visor');

      const fragments: Record<TrialId, boolean> = {
        skybound: Boolean(parsed.fragments?.skybound),
        loopline: Boolean(parsed.fragments?.loopline),
        cubestack: Boolean(parsed.fragments?.cubestack),
        bounce: Boolean(parsed.fragments?.bounce),
        driftcity: Boolean(parsed.fragments?.driftcity),
        zombies: Boolean(parsed.fragments?.zombies),
      };

      const validAchIds = new Set(ACHIEVEMENTS.map((a) => a.id));
      const processedAttemptIds = Array.isArray(parsed.processedAttemptIds)
        ? parsed.processedAttemptIds
            .filter((id): id is string => typeof id === 'string' && id.length > 0)
            .slice(-MAX_ATTEMPT_IDS)
        : [];

      return {
        schemaVersion: SCHEMA_VERSION,
        playerId: typeof parsed.playerId === 'string' && parsed.playerId.length > 0 ? parsed.playerId : base.playerId,
        displayName:
          typeof parsed.displayName === 'string' && parsed.displayName.trim().length > 0
            ? parsed.displayName.trim().slice(0, 20)
            : 'Explorer',
        introSeen: Boolean(parsed.introSeen),
        nexusRestored: Boolean(parsed.nexusRestored),
        playerLevel: clamp(parsed.playerLevel ?? 1, 1, 99, 1),
        xp: clamp(parsed.xp ?? 0, 0, 999999, 0),
        labTokens: clamp(parsed.labTokens ?? 20, 0, 999999, 20),
        fragments,
        trialRecords: {
          skybound: validateRecord(parsed.trialRecords?.skybound),
          loopline: validateRecord(parsed.trialRecords?.loopline),
          cubestack: validateRecord(parsed.trialRecords?.cubestack),
          bounce: validateRecord(parsed.trialRecords?.bounce),
          driftcity: validateRecord(parsed.trialRecords?.driftcity),
          zombies: validateRecord(parsed.trialRecords?.zombies),
        },
        achievements: Array.isArray(parsed.achievements)
          ? Array.from(
              new Set(parsed.achievements.filter((id): id is string => typeof id === 'string' && validAchIds.has(id)))
            )
          : [],
        processedAttemptIds,
        cosmetics: {
          color: typeof cos.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(cos.color) ? cos.color : base.cosmetics.color,
          accessory:
            cos.accessory && unlockedAcc.includes(cos.accessory) ? cos.accessory : 'visor',
          unlockedColors: base.cosmetics.unlockedColors,
          unlockedAccessories: unlockedAcc,
        },
        settings: {
          masterVolume: clamp(s.masterVolume ?? 0.7, 0, 1, 0.7),
          musicVolume: clamp(s.musicVolume ?? 0.45, 0, 1, 0.45),
          sfxVolume: clamp(s.sfxVolume ?? 0.85, 0, 1, 0.85),
          muted: Boolean(s.muted),
          graphicsQuality: validQuality,
          cameraSensitivity: clamp(s.cameraSensitivity ?? 1.0, 0.4, 2.0, 1.0),
          invertY: Boolean(s.invertY),
          reducedMotion: Boolean(s.reducedMotion),
        },
        recentGames: Array.isArray(parsed.recentGames)
          ? parsed.recentGames.filter((id): id is TrialId => ALL_TRIAL_IDS.includes(id as TrialId)).slice(0, 5)
          : [],
      };
    } catch {
      return null;
    }
  }

  private load(): PlayerProfile {
    try {
      const primary = this.parseProfile(localStorage.getItem(STORAGE_KEY));
      if (primary) return primary;

      const backup = this.parseProfile(localStorage.getItem(BACKUP_STORAGE_KEY));
      if (backup) return backup;

      const legacy = this.parseProfile(localStorage.getItem(LEGACY_STORAGE_KEY));
      if (legacy) {
        this.profile = legacy;
        this.save();
        return legacy;
      }

      return createDefaultProfile();
    } catch {
      return createDefaultProfile();
    }
  }

  public save(): boolean {
    try {
      const serialized = JSON.stringify(this.profile);
      localStorage.setItem(STORAGE_KEY, serialized);
      localStorage.setItem(BACKUP_STORAGE_KEY, serialized);
      this.lastSaveOk = true;
      this.lastSaveError = null;
      return true;
    } catch (err) {
      this.lastSaveOk = false;
      this.lastSaveError = err instanceof Error ? err.message : 'Local storage unavailable';
      return false;
    }
  }

  public retrySave(): boolean {
    return this.save();
  }

  public get(): PlayerProfile {
    return this.profile;
  }

  public getFragmentCount(): number {
    return CORE_TRIAL_IDS.filter((id) => this.profile.fragments[id]).length;
  }

  public allFragmentsCollected(): boolean {
    return this.getFragmentCount() === CORE_TRIAL_IDS.length;
  }

  public markIntroSeen(): void {
    this.profile.introSeen = true;
    this.save();
  }

  public setDisplayName(name: string): void {
    const cleaned = name.trim().slice(0, 20);
    this.profile.displayName = cleaned || 'Explorer';
    this.save();
  }

  public updateSettings(patch: Partial<ProfileSettings>): void {
    this.profile.settings = { ...this.profile.settings, ...patch };
    this.save();
  }

  public setColor(hex: string): void {
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      this.profile.cosmetics.color = hex;
      this.save();
    }
  }

  public selectOrUnlockAccessory(id: AvatarAccessory): { ok: boolean; reason?: string } {
    const def = AVATAR_ACCESSORIES.find((a) => a.id === id);
    if (!def) return { ok: false, reason: 'Unknown accessory' };
    if (this.profile.cosmetics.unlockedAccessories.includes(id)) {
      this.profile.cosmetics.accessory = id;
      this.save();
      return { ok: true };
    }
    if (this.profile.labTokens < def.cost) {
      return { ok: false, reason: `Need ${def.cost} Lab Tokens` };
    }
    this.profile.labTokens -= def.cost;
    this.profile.cosmetics.unlockedAccessories.push(id);
    this.profile.cosmetics.accessory = id;
    this.save();
    return { ok: true };
  }

  public recordPortalEntry(trialId: TrialId): string[] {
    const rec = this.profile.trialRecords[trialId];
    rec.attempts += 1;
    rec.lastPlayedAt = Date.now();
    this.profile.recentGames = [trialId, ...this.profile.recentGames.filter((id) => id !== trialId)].slice(0, 5);
    const unlocked = this.unlockAchievement('first_portal');
    this.save();
    return unlocked;
  }

  public unlockAchievement(id: string): string[] {
    if (this.profile.achievements.includes(id)) return [];
    if (!ACHIEVEMENTS.some((a) => a.id === id)) return [];
    this.profile.achievements.push(id);
    return [id];
  }

  public getXpForNextLevel(level = this.profile.playerLevel): number {
    return 150 + (level - 1) * 100;
  }

  private addXp(amount: number): boolean {
    this.profile.xp += amount;
    let leveledUp = false;
    while (this.profile.xp >= this.getXpForNextLevel(this.profile.playerLevel)) {
      this.profile.xp -= this.getXpForNextLevel(this.profile.playerLevel);
      this.profile.playerLevel += 1;
      leveledUp = true;
    }
    return leveledUp;
  }

  public submitTrialResult(result: TrialResult): RewardBreakdown {
    const runKey = result.attemptId || `${result.gameId}:${result.completedAt}:${result.score}`;
    if (this.submittedRunKeys.has(runKey)) {
      return {
        xpEarned: 0,
        tokensEarned: 0,
        fragmentGranted: false,
        newMedal: false,
        newBestScore: false,
        unlockedAchievements: [],
        leveledUp: false,
      };
    }
    this.submittedRunKeys.add(runKey);
    const ids = [...(this.profile.processedAttemptIds ?? []), runKey];
    this.profile.processedAttemptIds = ids.slice(-MAX_ATTEMPT_IDS);

    const rec = this.profile.trialRecords[result.gameId];
    const prevBestScore = rec.bestScore;
    const prevMedalRank = MEDAL_RANK[rec.bestMedal];
    const newMedalRank = MEDAL_RANK[result.medal];

    let xpEarned = 0;
    let tokensEarned = 0;
    let fragmentGranted = false;
    let newMedal = false;
    let newBestScore = false;
    const newlyUnlockedIds: string[] = [];

    if (result.score > rec.bestScore) {
      rec.bestScore = result.score;
      newBestScore = true;
      if (prevBestScore > 0) {
        newlyUnlockedIds.push(...this.unlockAchievement('replay_improver'));
      }
    }
    if (result.collectiblesFound > rec.bestCollectibles) {
      rec.bestCollectibles = result.collectiblesFound;
    }
    rec.lastPlayedAt = result.completedAt;

    if (result.completed) {
      const firstCompletion = !rec.completed;
      rec.completed = true;
      if (rec.bestTimeMs === null || result.durationMs < rec.bestTimeMs) {
        rec.bestTimeMs = result.durationMs;
      }
      if (typeof result.loopsUsed === 'number' && (rec.bestLoops == null || result.loopsUsed < rec.bestLoops)) {
        rec.bestLoops = result.loopsUsed;
      }
      if (typeof result.movesUsed === 'number' && (rec.bestMoves == null || result.movesUsed < rec.bestMoves)) {
        rec.bestMoves = result.movesUsed;
      }

      if (!this.profile.fragments[result.gameId]) {
        this.profile.fragments[result.gameId] = true;
        fragmentGranted = true;
        xpEarned += 120;
        tokensEarned += 35;
      } else {
        xpEarned += firstCompletion ? 80 : 25;
        tokensEarned += 10;
      }

      if (newMedalRank > prevMedalRank) {
        rec.bestMedal = result.medal;
        newMedal = true;
        const delta = newMedalRank - prevMedalRank;
        xpEarned += delta * 40;
        tokensEarned += delta * 15;
      }

      newlyUnlockedIds.push(...this.unlockAchievement('first_trial'));
      if (newMedalRank >= MEDAL_RANK.silver) newlyUnlockedIds.push(...this.unlockAchievement('first_silver'));
      if (newMedalRank >= MEDAL_RANK.gold) newlyUnlockedIds.push(...this.unlockAchievement('first_gold'));
      if (result.gameId === 'skybound' && (result.deathsOrFalls ?? 0) === 0) {
        newlyUnlockedIds.push(...this.unlockAchievement('clean_run'));
      }
      if (
        (result.gameId === 'skybound' && result.collectiblesFound >= 3) ||
        (result.gameId === 'loopline' && result.collectiblesFound >= 4)
      ) {
        newlyUnlockedIds.push(...this.unlockAchievement('collector'));
      }
      if (this.allFragmentsCollected()) {
        newlyUnlockedIds.push(...this.unlockAchievement('all_fragments'));
      }
      if (CORE_TRIAL_IDS.every((id) => this.profile.trialRecords[id].bestMedal === 'gold')) {
        newlyUnlockedIds.push(...this.unlockAchievement('master_explorer'));
      }
    } else if (result.score > 0) {
      xpEarned += 15;
      tokensEarned += 5;
    }

    this.profile.labTokens += tokensEarned;
    const leveledUp = this.addXp(xpEarned);
    this.save();

    return {
      xpEarned,
      tokensEarned,
      fragmentGranted,
      fragmentName: fragmentGranted ? TRIAL_MANIFESTS[result.gameId].fragmentName : undefined,
      newMedal,
      newBestScore,
      unlockedAchievements: ACHIEVEMENTS.filter((a) => newlyUnlockedIds.includes(a.id)),
      leveledUp,
    };
  }

  public markNexusRestored(): string[] {
    const first = !this.profile.nexusRestored;
    this.profile.nexusRestored = true;
    const ids = this.unlockAchievement('nexus_restored');
    if (first) {
      this.profile.labTokens += 50;
      this.addXp(180);
    }
    this.save();
    return ids;
  }

  public resetProgress(): void {
    const settings = this.profile.settings;
    this.profile = createDefaultProfile();
    this.profile.settings = settings;
    this.submittedRunKeys.clear();
    this.save();
  }
}
