# PLAYLAB: NEXUS — Architecture (V2.0)

## Layer Ownership
- **Application Shell (`src/main.ts`):** Owns the global `AppState` machine, single `THREE.WebGLRenderer`, single `requestAnimationFrame` loop, UI rendering, resize/visibility hooks, and module transitions.
- **Rendering:** Single `WebGLRenderer` with quality-tier pixel ratio caps (`low: 1.0`, `medium: 1.5`, `high: 2.0`) and centralized resize handling.
- **World (`src/hub/nexusHub.ts`):** Hub geometry, stylized avatar, Nexus Core restoration transforms, portals, and interaction zones.
- **Game Modules (`src/games/`):** Isolated scenes, cameras, logical game states, and rules (`skybound.ts`, `loopline.ts`, `cubestack.ts`). Rendered meshes are never the authority for puzzle or placement logic.
- **Shared Services (`src/services/`):**
  - `inputManager.ts` — Central context-scoped keyboard/focus/blur/tab-hide input service.
  - `profile.ts` — Versioned `SaveService` (`schemaVersion: 2`), v1→v2 migration, last-known-good backup key, and transactional `RewardService` (`attemptId` deduplication).
  - `audio.ts` — Web Audio procedural synthesis with master/music/sfx/mute controls unlocked after first user gesture.
  - `catalog.ts` — Authoritative 16-game portfolio catalog (3 priority playable + 13 locked expansion concepts).

## Global Application States
`BOOT` → `TITLE` | `ERROR`  
`TITLE` → `INTRO` | `HUB`  
`INTRO` → `HUB`  
`HUB` → `LIBRARY` | `BRIEFING` | `TRIAL_LOADING` | `SETTINGS` | `FINALE` | `TITLE`  
`LIBRARY` → `HUB` | `BRIEFING` | `TRIAL_LOADING`  
`BRIEFING` → `HUB` | `TRIAL_LOADING`  
`TRIAL_LOADING` → `TRIAL_PLAYING` | `ERROR`  
`TRIAL_PLAYING` → `PAUSED` | `RESULTS` | `HUB`  
`PAUSED` → `TRIAL_PLAYING` | `SETTINGS` | `HUB`  
`RESULTS` → `TRIAL_LOADING` | `HUB` | `FINALE`  
`FINALE` → `HUB`  
`ERROR` → `TITLE` | `HUB`

## Module Lifecycle Contract
`create/initialize(context, config)` → `mount()` → `start()` → `update(dt)` → `pause()/resume()` → `restart()` → `getResult()` → `getDiagnostics()` → `dispose()`
- Single active module at a time.
- `dispose()` is idempotent.
- Paused modules do not advance simulation.
- Modules submit `TrialResult` with a unique `attemptId` once per attempt; they never mutate profile state directly.

## Save Schema (`schemaVersion: 2`)
- Primary key: `playlab_nexus_profile_v2`
- Backup key: `playlab_nexus_profile_v2_backup`
- Legacy migration key: `playlab_nexus_profile_v1` (auto-migrated cleanly on first v2 boot)
- Tracks bounded `processedAttemptIds` ring buffer (last 100 attempts) for cross-reload deduplication.
