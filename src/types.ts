export type AppState =
  | 'BOOT'
  | 'TITLE'
  | 'INTRO'
  | 'HUB'
  | 'LIBRARY'
  | 'BRIEFING'
  | 'TRIAL_LOADING'
  | 'TRIAL_PLAYING'
  | 'PAUSED'
  | 'RESULTS'
  | 'FINALE'
  | 'ERROR';

export type TrialId = 'skybound' | 'loopline' | 'cubestack' | 'bounce' | 'driftcity' | 'zombies';
export type Medal = 'none' | 'bronze' | 'silver' | 'gold';
export type PortalState = 'locked' | 'available' | 'inProgress' | 'completed';
export type GraphicsQuality = 'low' | 'medium' | 'high';
export type AvatarAccessory = 'none' | 'visor' | 'wings' | 'halo' | 'cape';

export interface GameManifest {
  id: TrialId;
  title: string;
  genre: string;
  shortDescription: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  accent: string;
  accentHex: number;
  coverImage: string;
  controlsSummary: string[];
  objective: string;
  optionalGoal: string;
  medalCriteria: string;
  moduleVersion: number;
  supportsTouch: boolean;
  estimatedMinutes: number;
  fragmentName: string;
}

export interface TrialRecord {
  completed: boolean;
  bestScore: number;
  bestTimeMs: number | null;
  bestMedal: Medal;
  bestCollectibles: number;
  bestLoops?: number | null;
  bestMoves?: number | null;
  attempts: number;
  lastPlayedAt: number | null;
}

export interface ProfileSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  graphicsQuality: GraphicsQuality;
  cameraSensitivity: number;
  invertY: boolean;
  reducedMotion: boolean;
}

export interface PlayerCosmetics {
  color: string;
  accessory: AvatarAccessory;
  unlockedColors: string[];
  unlockedAccessories: AvatarAccessory[];
}

export interface PlayerProfile {
  schemaVersion: number;
  playerId: string;
  displayName: string;
  introSeen: boolean;
  nexusRestored: boolean;
  playerLevel: number;
  xp: number;
  labTokens: number;
  fragments: Record<TrialId, boolean>;
  trialRecords: Record<TrialId, TrialRecord>;
  achievements: string[];
  processedAttemptIds?: string[];
  cosmetics: PlayerCosmetics;
  settings: PlayerSettings;
  recentGames: TrialId[];
}

export type PlayerSettings = ProfileSettings;

export interface TrialResult {
  attemptId?: string;
  gameId: TrialId;
  completed: boolean;
  score: number;
  durationMs: number;
  medal: Medal;
  collectiblesFound: number;
  collectiblesTotal: number;
  optionalObjectives: string[];
  deathsOrFalls?: number;
  loopsUsed?: number;
  movesUsed?: number;
  layersCleared?: number;
  completedAt: number;
  summaryNote?: string;
}

export interface RewardBreakdown {
  xpEarned: number;
  tokensEarned: number;
  fragmentGranted: boolean;
  fragmentName?: string;
  newMedal: boolean;
  newBestScore: boolean;
  unlockedAchievements: AchievementDef[];
  leveledUp: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface HudSnapshot {
  title: string;
  objective: string;
  metrics: { label: string; value: string; accent?: string }[];
  statusHint?: string;
  phaseLabel?: string;
  phaseColor?: string;
  dashCooldownRatio?: number;
  nextPieceLabel?: string;
  roomLabel?: string;
  hintText?: string;
  touchControls?: 'skybound' | 'loopline' | 'cubestack' | 'bounce' | 'driftcity' | 'zombies';
}

export interface GameContext {
  audio: import('./services/audio').AudioService;
  getSettings: () => ProfileSettings;
  onHudUpdate: (snapshot: HudSnapshot) => void;
  onComplete: (result: TrialResult) => void;
  onNotify: (message: string, tone?: 'info' | 'success' | 'warn') => void;
  onRequestExit: () => void;
  canvas: HTMLCanvasElement;
  renderer: import('three').WebGLRenderer;
}

export interface ModuleDiagnostics {
  moduleId: string;
  mounted: boolean;
  paused: boolean;
  disposed: boolean;
  activeObjects: number;
  geometries: number;
  materials: number;
  notes?: string;
}

export interface GameModule {
  id: TrialId;
  create(context: GameContext): Promise<void> | void;
  initialize?(context: GameContext, config?: unknown): Promise<void> | void;
  mount(): void;
  start(): void;
  update(deltaTime: number): void;
  resize(width: number, height: number): void;
  pause(): void;
  resume(): void;
  restart(): void;
  complete?(result: TrialResult): void;
  getScene(): import('three').Scene;
  getCamera(): import('three').PerspectiveCamera;
  getResult(): TrialResult | null;
  getDiagnostics?(): ModuleDiagnostics;
  triggerAction?(action: string): void;
  dispose(): void;
}

export const TRIAL_MANIFESTS: Record<TrialId, GameManifest> = {
  skybound: {
    id: 'skybound',
    title: 'Skybound Circuit',
    genre: '3D Platformer',
    shortDescription: 'Leap floating islands, ride moving slabs, and toggle cyan/violet phase bridges to ignite the Sky Beacon.',
    difficulty: 'Easy',
    accent: '#22d3ee',
    accentHex: 0x22d3ee,
    coverImage: '/covers/skybound.png',
    controlsSummary: [
      'WASD: Move (camera-relative)',
      'Drag Mouse / Arrow L/R: Camera',
      'Space: Jump (coyote + buffer)',
      'Shift: Air Dash (cooldown)',
      'E / Q: Toggle Phase Bridge / Beacon',
      'R: Restart • Esc: Pause',
    ],
    objective: 'Cross all sky sectors and activate the Final Beacon to recover the Sky Fragment.',
    optionalGoal: 'Collect all 3 Energy Shards • Optional: clear with 0 falls.',
    medalCriteria: 'Gold: ≥ 900 pts (fast, shards, low falls) • Silver: ≥ 650 • Bronze: Finish',
    moduleVersion: 1,
    supportsTouch: true,
    estimatedMinutes: 3,
    fragmentName: 'Sky Fragment',
  },
  loopline: {
    id: 'loopline',
    title: 'Loopline',
    genre: 'Time-Loop Puzzle',
    shortDescription: 'Record your route each turn; your translucent echo replays it to hold switches while you escape.',
    difficulty: 'Medium',
    accent: '#a78bfa',
    accentHex: 0xa78bfa,
    coverImage: '/covers/loopline.png',
    controlsSummary: [
      'WASD / Arrows: Move 1 tile (1 turn)',
      'Space / F: Wait 1 turn',
      'E: End loop & spawn echo',
      'Z: Undo room echoes • H: Hint',
      'R: Reset room • Esc: Pause',
    ],
    objective: 'Activate linked switches with your past echoes and guide the real explorer to the open exit.',
    optionalGoal: 'Grab the Memory Fragment before exiting • Beat par loops.',
    medalCriteria: 'Gold: Clear all 8 rooms ≤ 19 total loops • Silver: ≤ 26 • Bronze: Clear',
    moduleVersion: 1,
    supportsTouch: true,
    estimatedMinutes: 5,
    fragmentName: 'Echo Fragment',
  },
  cubestack: {
    id: 'cubestack',
    title: 'Cube Stack',
    genre: '3D Block Puzzle',
    shortDescription: 'Drop curated polycube pieces inside a 4×4×7 chamber and clear full horizontal layers for combos.',
    difficulty: 'Medium',
    accent: '#fbbf24',
    accentHex: 0xfbbf24,
    coverImage: '/covers/cubestack.png',
    controlsSummary: [
      'WASD / Arrows: Shift piece on XZ',
      'Q / E: Rotate Y (90°)',
      'Z / X: Rotate X / Z (90°)',
      'Space: Hard drop • C: Soft drop',
      'Drag Mouse: Orbit • R: Restart • Esc: Pause',
    ],
    objective: 'Clear 5 full horizontal layers to recover the Stack Fragment (or play on for a high score).',
    optionalGoal: 'Trigger a multi-layer clear for a combo bonus.',
    medalCriteria: 'Gold: ≥ 1,400 pts • Silver: ≥ 900 pts • Bronze: 5 layers cleared',
    moduleVersion: 1,
    supportsTouch: true,
    estimatedMinutes: 4,
    fragmentName: 'Cube Fragment',
  },
  bounce: {
    id: 'bounce',
    title: 'Bounce Reactor',
    genre: '3D Physics Arena',
    shortDescription: 'Deflect a supercharged orb across a sunlit coastal arena to shatter floating energy prisms.',
    difficulty: 'Easy',
    accent: '#06b6d4',
    accentHex: 0x06b6d4,
    coverImage: '/covers/bounce.png',
    controlsSummary: [
      'A/D or Arrows: Move deflector',
      'Space: Launch orb',
      'Drag Mouse: Aim',
      'R: Restart • Esc: Pause',
    ],
    objective: 'Smash all energy prisms using angled 3D rebounds before losing 3 orbs.',
    optionalGoal: 'Chain rapid rebounds for combo bonuses • Clear moving prisms.',
    medalCriteria: 'Gold: ≥ 1,400 pts • Silver: ≥ 900 pts • Bronze: Clear all prisms',
    moduleVersion: 1,
    supportsTouch: true,
    estimatedMinutes: 3,
    fragmentName: 'Reactor Core',
  },
  driftcity: {
    id: 'driftcity',
    title: 'Drift City',
    genre: 'Open World Driving',
    shortDescription: 'Explore a sunlit coastal island city, drift through wide boulevards to charge nitro, and launch off stunt ramps.',
    difficulty: 'Easy',
    accent: '#f97316',
    accentHex: 0xf97316,
    coverImage: '/covers/driftcity.png',
    controlsSummary: [
      'W/S: Throttle / Reverse',
      'A/D: Steer',
      'Space: Handbrake Drift',
      'Shift: Nitro Boost',
      'V: Switch Vehicle (GTR / Hypercar / SUV / Muscle)',
      '1–4: Side Missions',
      'R: Reset Car • Esc: Pause',
    ],
    objective: 'Freely explore the sunlit coastal city, hit stunt ramps, drift to charge nitro, and clear 6 beacon gates!',
    optionalGoal: 'Hit stunt ramps and drift corners for bonus score.',
    medalCriteria: 'Gold: ≥ 1,500 pts • Silver: ≥ 1,000 pts • Bronze: Clear 6 beacon gates',
    moduleVersion: 1,
    supportsTouch: true,
    estimatedMinutes: 4,
    fragmentName: 'City Key',
  },
  zombies: {
    id: 'zombies',
    title: 'Zombie Outbreak',
    genre: '3D Arcade Shooter',
    shortDescription: 'Defend the Sunset Boardwalk against 3 escalating waves of stylized zombies with your plasma blaster.',
    difficulty: 'Medium',
    accent: '#10b981',
    accentHex: 0x10b981,
    coverImage: '/covers/zombies.png',
    controlsSummary: [
      'WASD: Move',
      'Mouse: Aim camera',
      'Click / Space: Fire plasma blaster',
      'Shift: Dash',
      'R: Restart • Esc: Pause',
    ],
    objective: 'Defend the Sunset Boardwalk! Blast 3 waves of stylized zombies before your shield hits 0.',
    optionalGoal: 'Clear with ≥ 80% shield intact • Grab glowing Shield Orbs.',
    medalCriteria: 'Gold: ≥ 1,600 pts • Silver: ≥ 1,000 • Bronze: Survive 3 waves',
    moduleVersion: 1,
    supportsTouch: true,
    estimatedMinutes: 4,
    fragmentName: 'Outbreak Badge',
  },
};

export const FUTURE_EXPERIENCES = [
  { id: 'circuit', title: 'Circuit Architect', genre: 'Connection / Logic', wave: 1, coreVerb: 'Connect and redirect energy', summary: 'Place and rotate track pieces and splitters to route energy to ordered receivers.' },
  { id: 'tideline', title: 'Tideline', genre: 'Environmental State Puzzle', wave: 1, coreVerb: 'Change discrete water levels', summary: 'Shift water between Low, Mid, and High states to move objects and reveal routes.' },
  { id: 'shadow', title: 'Shadow Courier', genre: 'Light / Spatial Logic', wave: 1, coreVerb: 'Reshape safe shadow paths', summary: 'Rotate mirrors and move blockers to carve safe shadow corridors.' },
  { id: 'portal', title: 'Portal Courier', genre: 'Spatial Logistics', wave: 2, coreVerb: 'Route parcels through paired portals', summary: 'Send energy parcels through paired portals that preserve or rotate direction.' },
  { id: 'mazemorph', title: 'Maze Morph', genre: 'Spatial Graph Puzzle', wave: 2, coreVerb: 'Rotate connected room modules', summary: 'Rotate rooms in 90° steps to align doors and build connected escape paths.' },
  { id: 'serpent', title: 'Serpent Shift', genre: '3D Grid Navigation', wave: 2, coreVerb: 'Route a growing body through layers', summary: 'Guide an energy serpent across layered grids and ordered circuit tiles.' },
  { id: 'magnetron', title: 'Magnetron', genre: 'Polarity / Object Routing', wave: 3, coreVerb: 'Attract or repel objects', summary: 'Switch bounded magnetic polarity to slide marked metallic blocks onto switches.' },
  { id: 'skytunnel', title: 'Sky Tunnel', genre: '3D Flying / Timing', wave: 3, coreVerb: 'Pilot through depth lanes', summary: 'Fly a glider through rings across three depth lanes with controlled boost charges.' },
  { id: 'orbit', title: 'Orbit Runner', genre: 'Momentum / Timing', wave: 3, coreVerb: 'Transfer between circular paths', summary: 'Attach to circular gravity arcs and time launches between orbital zones.' },
  { id: 'gravity', title: 'Gravity Lab', genre: 'Deterministic Physics Puzzle', wave: 4, coreVerb: 'Change gravity direction', summary: 'Rotate discrete gravity vectors so blocks settle cleanly onto pressure plates.' },
  { id: 'microbuilder', title: 'Micro Builder', genre: 'Constrained Construction', wave: 4, coreVerb: 'Construct a valid route from parts', summary: 'Assemble platforms, ramps, and switches within budget so a test avatar reaches the goal.' },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_portal', title: 'First Portal', description: 'Enter your first Nexus trial portal.', icon: '🌀' },
  { id: 'first_trial', title: 'First Trial Complete', description: 'Finish any priority trial.', icon: '✨' },
  { id: 'first_silver', title: 'Silver Standard', description: 'Earn a Silver medal or better.', icon: '🥈' },
  { id: 'first_gold', title: 'Gold Mastery', description: 'Earn a Gold medal in any trial.', icon: '🥇' },
  { id: 'all_fragments', title: 'Fragment Seeker', description: 'Recover all three Core Fragments.', icon: '💎' },
  { id: 'nexus_restored', title: 'Nexus Restored', description: 'Reactivate the central Nexus Core.', icon: '🌟' },
  { id: 'clean_run', title: 'Clean Run', description: 'Finish Skybound Circuit with zero falls.', icon: '🪽' },
  { id: 'collector', title: 'Shard Collector', description: 'Collect all 3 shards in Skybound or 4+ memory nodes in Loopline.', icon: '🔷' },
  { id: 'replay_improver', title: 'Replay Improver', description: 'Beat a previous best score on a replay.', icon: '📈' },
  { id: 'master_explorer', title: 'Master Explorer', description: 'Earn Gold in all three priority trials.', icon: '👑' },
];
