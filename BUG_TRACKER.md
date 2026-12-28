# PLAYLAB: NEXUS — Bug Tracker

| ID | Severity | Area | Description | Status | Fix / Verification |
|---|---|---|---|---|---|
| BUG-001 | P0 | Types / Reward Integrity | `profile.ts` references `result.attemptId` but `TrialResult` in `src/types.ts` lacks `attemptId` declaration (may fail strict checking / allow missing IDs). | Open → Fixing in M2 | Add `attemptId: string` to `TrialResult`, generate unique IDs in all 3 modules |
| BUG-002 | P0 | Persistence | `profile.ts` silently swallows `localStorage.setItem` errors without notifying UI or offering retry, and lacks backup snapshot + persisted `attemptId` dedup across reload. | Open → Fixing in M2 | Upgrade to Save v2 with `saveOk`/`lastSaveError`, backup key, and `retrySave()` |
| BUG-003 | P1 | Input Routing | Distributed `keydown` listeners lack a unified context-scoped `InputManager` with guaranteed held-key reset on blur/pause/tab-hide and text-field suppression. | Open → Fixing in M2 | Implement `src/services/inputManager.ts` and integrate in `main.ts` |
| BUG-004 | P1 | Portfolio Completeness | `FUTURE_EXPERIENCES` lists only 5 of 13 locked expansion concepts from the V2.0 spec. | Open → Fixing in M2 | Expand to all 13 locked expansion concepts with unique core verbs & waves |
| BUG-005 | P2 | Fonts / Offline | `index.html` loads Google Fonts CDN (`Inter`, `Space Grotesk`). No broken local fallback, but offline environments fall back to system sans-serif. | Tracked | Documented in `ASSET_CREDITS.md`; system font stack fallback active |
