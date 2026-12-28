# PLAYLAB: NEXUS — Asset Credits

All 3D geometry, textures, signage sprites, UI styling, and synthesized audio in this build are **100% original and procedurally generated at runtime**. No external or third-party image, model, or audio assets are required.

| Asset Group | Source | Licence / Status | Module |
|---|---|---|---|
| Hex Decking & Bump Map | `createHexDeckTexture()` (Canvas 2D) | Original / Owned | `src/services/textures.ts` |
| Brushed Metal Panel Texture | `createMetalPanelTexture()` (Canvas 2D) | Original / Owned | `src/services/textures.ts` |
| Accessible Phase A/B Textures | `createPhaseTexture()` (Canvas 2D) | Original / Owned | `src/services/textures.ts` |
| Beveled Cube Face Texture | `createCubeFaceTexture()` (Canvas 2D) | Original / Owned | `src/services/textures.ts` |
| 3D Floating Signage Sprites | `createLabelSprite()` (Canvas 2D) | Original / Owned | `src/services/textures.ts` |
| Explorer Avatar & World Geometry | Three.js procedural meshes | Original / Owned | `src/hub/nexusHub.ts` |
| Trial Environments & Props | Three.js procedural meshes | Original / Owned | `src/games/*.ts` |
| Sound Effects & Ambient Pad | Web Audio API synth | Original / Owned | `src/services/audio.ts` |
| Google Fonts (`Space Grotesk`, `Inter`) | Google Fonts CSS fallback to system UI | SIL Open Font License (graceful fallback) | `index.html` |
