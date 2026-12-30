# PLAYLAB: NEXUS — 3D Game Universe

A browser-based, zero-login 3D game hub built with **TypeScript**, **procedural Three.js**, and **Vite**.

- **Production URL (Vercel):** https://playlab-nexus.vercel.app/
- **GitHub Pages Backup:** https://dongamer9107.github.io/playlab-nexus/
- **Repository:** https://github.com/DonGamer9107/playlab-nexus

---

## Key Features
- **Interactive 3D Nexus Hub (`src/hub/nexusHub.ts`):** Stylized explorer avatar, portal launching, interaction zones, and a physical Nexus Core that transforms as Core Fragments are collected.
- **Single-Renderer Architecture (`src/main.ts`):** One `THREE.WebGLRenderer`, one `requestAnimationFrame` loop, strict `AppState` machine, quality-tier pixel-ratio caps (`low: 1.0`, `medium: 1.5`, `high: 2.0`), and `try/catch` module-launch error boundary.
- **Central Input Service (`src/services/inputManager.ts`):** Context-scoped keyboard handling, text-field suppression, scroll prevention for `Space`/Arrow keys, and automatic held-key reset on blur/pause/tab-hide.
- **Save Schema v2 & Reward Integrity (`src/services/profile.ts`):** Versioned `localStorage` persistence (`playlab_nexus_profile_v2` + backup key), automatic v1→v2 migration, bounded `processedAttemptIds` deduplication ring buffer, and save-failure retry handling.
- **Procedural Audio (`src/services/audio.ts`):** Web Audio API synthesizer with master, music, SFX, and mute controls.
- **Module Registry (`src/services/moduleRegistry.ts`):** Lazy-loaded `ModuleFactory` registry with runtime contract validators (`validateGameModule`, `validateExpansionModule`).
- **Creator Lab V1 (`src/creator/`):** Standalone snap-grid editor with 4 templates (`parkour`, `maze`, `racing`, `puzzle`), structural validator, and versioned `localStorage` storage.
- **PWA & Offline Support (`public/manifest.webmanifest`, `public/sw.js`, `src/pwa.ts`):** Installable manifest, cache-first static asset service worker, and tested registration helper.

## Game Modules (`src/games/`)
- **Core Hub Trials:** `skybound.ts`, `loopline.ts`, `cubestack.ts`, `bounceReactor.ts`, `driftCity.ts`, `zombieOutbreak.ts`
- **Expansion Modules:** `circuitArchitect.ts`, `driftDelivery.ts`, `gravityLab.ts`, `magnetron.ts`, `mazeMorph.ts`, `microBuilder.ts`, `orbitRunner.ts`, `portalCourier.ts`, `shadowCourier.ts`, `skyTunnel.ts`, `tideline.ts`

## Local Development
```bash
npm install
npm run dev      # http://localhost:5174
npm test         # Vitest unit & validation suite
npm run build    # TypeScript check + production Vite bundle
npm run preview  # Serve dist/ locally on port 5174
```

## Compliance & Privacy
- **Zero login, zero PII, zero external accounts**
- **Zero monetization, ads, or loot boxes**
- **100% procedural Three.js geometry and Web Audio synthesis**

## Documentation
- [PROJECT_STATUS.md](./PROJECT_STATUS.md) — Current build, test, and milestone status
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Layer ownership, state machine, lifecycle, and save schema
- [REQUIREMENTS.md](./REQUIREMENTS.md) — Requirements traceability matrix
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Vercel, Render, and GitHub Pages configuration
- [COMPETITION_PITCH.md](./COMPETITION_PITCH.md) — Submission overview and engineering highlights
- [BUG_TRACKER.md](./BUG_TRACKER.md) · [QA_REPORT.md](./QA_REPORT.md) · [ASSET_CREDITS.md](./ASSET_CREDITS.md)
