# PLAYLAB: NEXUS — QA Report

**Date:** 28 December 2026  
**Environment:** Windows · Node `v26.15.1` · npm `11.21.0` · Vite `6.4.6` · TypeScript `5.7.3` · Vitest `5.1.2`

## Verified Automated Results
| Command | Result | Details |
|---|---|---|
| `npm test` | **PASS (10/10)** | `cubestack.test.ts` (2/2), `loopline.test.ts` (3/3), `profile.test.ts` (5/5) — 509ms |
| `npm run build` | **PASS** | `tsc && vite build` — 1.90s (`index.html` 0.84 kB, CSS 9.33 kB, JS 612.51 kB) |

## Real Bugs Caught & Fixed During This Run
1. **P0 — Loopline Room 6 (`Memory Lane`) unsolvable:** Shortest BFS path was 12 steps, `actionLimit` was 11. Raised `actionLimit` to `14`.
2. **P0 — Loopline Room 6 (`Memory Lane`) gate bypass:** Wall at `x=5` stopped at `y=4`, allowing players to walk around the bottom and bypass Switch A. Added walls at `{5,5}`, `{5,6}`, `{5,7}`.
3. **P0 — Loopline Room 8 (`Nexus Synthesis`) unsolvable:** Shortest BFS path was 14 steps, `actionLimit` was 13. Raised `actionLimit` to `16`.

## Known Limitations (Honest Disclosure)
- **Live browser manual playthrough** (desktop + mobile touch) has not yet been executed in this automated session.
- **Public deployment URL (M9)** is not yet published.
- **13 Expansion games (M7)** and **Creator Lab (M8)** remain clearly locked future roadmap concepts.
- Single JS bundle (`612.51 kB`) triggers Vite's 500 kB chunk warning (P3 future optimization).
