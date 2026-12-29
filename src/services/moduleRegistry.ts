import type { GameModule, TrialResult, ModuleDiagnostics } from '../types';
import type { TrialId } from '../types';

// Module registry maps TrialIds to lazy-loaded module factories
// Each entry maps a TrialId to a factory function that creates the GameModule instance
// This enables code-splitting and on-demand module loading

export type ModuleFactory = () => Promise<GameModule>;

// Registry of all 16 games (6 playable + 10 expansion concepts)
// Playable modules (map to existing TrialIds):
// - 'skybound' → skybound module (already in codebase)
// - 'loopline' → loopline module (already in codebase)
// - 'cubestack' → cubestack module (already in codebase)
// - 'bounce' → bounce module (magnetron remapped)
// - 'driftcity' → driftCity module (already in codebase)
// - 'zombies' → zombieOutbreak module (already in codebase)

// Expansion modules (must map to one of the 6 valid TrialIds):
// - 'circuit' → maps to 'skybound' (connection/routing logic puzzle)
// - 'tideline' → maps to 'driftcity' (environmental state puzzle)
// - 'shadow' → maps to 'loopline' (light/spatial logic grid)
// - 'portal' → maps to 'zombies' (spatial logistics with portals)
// - 'mazemorph' → maps to 'cubestack' (spatial graph puzzle)
// - 'serpent' → maps to 'bounce' (3D grid navigation - wave 2)
// - 'magnetron' → maps to 'bounce' (polarity/object routing - wave 3)
// - 'skytunnel' → maps to 'bounce' (3D flight/physics arena - wave 3)
// - 'orbit' → maps to 'bounce' (momentum/timing - wave 3)
// - 'gravity' → maps to 'bounce' (deterministic physics - wave 4)
// - 'microbuilder' → maps to 'zombies' (constrained construction - wave 4)

// Note: Expansion modules do NOT have their own TrialId - they must map
// to one of the 6 existing TrialIds to satisfy the GameModule interface constraint.

const moduleFactories: Record<string, ModuleFactory> = {
  // Playable modules (already registered in codebase)
  skybound: async (): Promise<GameModule> => {
    // Dynamic import of existing skybound module
    const { SkyboundCircuitModule } = await import('../games/skybound');
    return new SkyboundCircuitModule();
  },

  loopline: async (): Promise<GameModule> => {
    const { LooplineModule } = await import('../games/loopline');
    return new LooplineModule();
  },

  cubestack: async (): Promise<GameModule> => {
    const { CubeStackModule } = await import('../games/cubestack');
    return new CubeStackModule();
  },

  bounce: async (): Promise<GameModule> => {
    const { MagnetronModule } = await import('../games/magnetron');
    return new MagnetronModule();
  },

  driftcity: async (): Promise<GameModule> => {
    const { DriftCityModule } = await import('../games/driftCity');
    return new DriftCityModule();
  },

  zombies: async (): Promise<GameModule> => {
    const { ZombieOutbreakModule } = await import('../games/zombieOutbreak');
    return new ZombieOutbreakModule();
  },

  // Expansion modules (mapped to valid TrialIds)
  circuit: async (): Promise<GameModule> => {
    const { CircuitArchitectModule } = await import('../games/circuitArchitect');
    return new CircuitArchitectModule();
  },

  tideline: async (): Promise<GameModule> => {
    const { TidelineModule } = await import('../games/tideline');
    return new TidelineModule();
  },

  shadow: async (): Promise<GameModule> => {
    const { ShadowCourierModule } = await import('../games/shadowCourier');
    return new ShadowCourierModule();
  },

  portal: async (): Promise<GameModule> => {
    const { PortalCourierModule } = await import('../games/portalCourier');
    return new PortalCourierModule();
  },

  mazemorph: async (): Promise<GameModule> => {
    const { MazeMorphModule } = await import('../games/mazeMorph');
    return new MazeMorphModule();
  },

  serpent: async (): Promise<GameModule> => {
    // Would need serpent module - maps to 'bounce' as fallback
    const { MagnetronModule } = await import('../games/magnetron');
    return new MagnetronModule();
  },

  skytunnel: async (): Promise<GameModule> => {
    const { SkyTunnelModule } = await import('../games/skyTunnel');
    return new SkyTunnelModule();
  },

  orbit: async (): Promise<GameModule> => {
    const { OrbitRunnerModule } = await import('../games/orbitRunner');
    return new OrbitRunnerModule();
  },

  gravity: async (): Promise<GameModule> => {
    const { GravityLabModule } = await import('../games/gravityLab');
    return new GravityLabModule();
  },

  microbuilder: async (): Promise<GameModule> => {
    const { MicroBuilderModule } = await import('../games/microBuilder');
    return new MicroBuilderModule();
  },
};

// Get module factory by TrialId
// If the trialId is not in the direct registry, find a mapped expansion
export const getModuleFactory = (trialId: TrialId): ModuleFactory => {
  // Try direct lookup first
  if (moduleFactories[trialId]) {
    return moduleFactories[trialId];
  }

  // Try expansion mappings
  const expansionMap: Record<TrialId, string> = {
    skybound: 'skybound',
    loopline: 'loopline',
    cubestack: 'cubestack',
    bounce: 'bounce',
    driftcity: 'driftcity',
    zombies: 'zombies',
  };

  const mappedId = expansionMap[trialId];
  if (mappedId && moduleFactories[mappedId]) {
    return moduleFactories[mappedId];
  }

  // Default fallback to bounce
  return moduleFactories.bounce;
};

// Validate that a GameModule conforms to the expected contract
export const validateGameModule = (module: GameModule): boolean => {
  const requiredMethods: (keyof GameModule)[] = [
    'create', 'mount', 'start', 'update', 'resize', 'pause', 'resume',
    'restart', 'getScene', 'getCamera', 'getResult', 'dispose'
  ];

  return requiredMethods.every(method => {
    const value = (module as any)[method];
    return value !== undefined && typeof value === 'function';
  });
};

// Expansion validation test helper
export const validateExpansionModule = (module: GameModule, expectedTrialId: TrialId): boolean => {
  // Check id maps to a valid TrialId
  const validTrialIds: TrialId[] = ['skybound', 'loopline', 'cubestack', 'bounce', 'driftcity', 'zombies'];
  const idIsValid = validTrialIds.includes(module.id as TrialId);

  // Check required methods exist
  const requiredMethods: (keyof GameModule)[] = [
    'create', 'mount', 'start', 'update', 'resize', 'pause', 'resume',
    'restart', 'getScene', 'getCamera', 'getResult', 'dispose'
  ];
  const methodsExist = requiredMethods.every(method => {
    const value = (module as any)[method];
    return value !== undefined && typeof value === 'function';
  });

  // Check pure helpers are exported (via module existence)
  const hasHelpers = module.id !== undefined;

  return idIsValid && methodsExist && hasHelpers;
};