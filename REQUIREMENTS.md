# PLAYLAB: NEXUS — Requirements Traceability (V2.0)

Format: `ID | Title | Priority | Status | Verification Method | Evidence`

| ID | Requirement | Priority | Status | Verification Method | Evidence |
|---|---|---|---|---|---|
| HUB-001 | Player can enter and navigate the 3D Nexus Hub | P0 | Implemented (Verifying) | Keyboard/touch movement & browser test | Pending M5/M6 QA run |
| HUB-004 | Portal launches the correct game module and returns safely | P0 | Implemented (Verifying) | Repeated 10× portal lifecycle test | Pending M2 QA run |
| HUB-007 | Each Core Fragment visibly transforms a physical hub system | P0 | Implemented | Visual inspection per fragment state | Verified in `nexusHub.ts` |
| SKY-003 | Phase switching never removes support unfairly | P0 | Hardening | Occupied/airborne transition audit & test | M3 in queue |
| SKY-005 | Moving platforms carry player without sliding/detaching | P0 | Hardening | Delta-position carry check | M3 in queue |
| LOOP-005 | Echoes replay exact resolved positions | P0 | Hardening | Automated deterministic route unit test | M4 Vitest |
| LOOP-008 | Only real player can trigger exit victory | P0 | Hardening | Automated echo-on-exit negative unit test | M4 Vitest |
| LOOP-010 | All 8 authored Loopline rooms verified solvable | P0 | Hardening | Automated solution replay proof | M4 Vitest |
| CUBE-004 | 90° rotations preserve unique valid integer coordinates | P0 | Hardening | All-axis rotation unit tests | M4 Vitest |
| CUBE-006 | Single deterministic compaction rule (rigid stack-preserving) | P0 | Hardening | Layer-clear & compaction unit tests | M4 Vitest |
| SAVE-003 | Save schema v2 validates, backs up, and migrates v1 safely | P0 | In Progress | Fresh, v1, corrupt, empty save unit tests | M2 Vitest |
| REWARD-002 | One-time fragments and duplicate `attemptId` never double-award | P0 | In Progress | Duplicate submission unit test | M2 Vitest |
| SAVE-005 | Honest save-failure warning + retry if `localStorage` fails | P1 | In Progress | Mocked `localStorage` throw test | M2 Vitest |
| INPUT-001 | Central `InputManager` with context maps & held-key reset | P0 | In Progress | Focus, pause, blur, tab-hide check | M2 |
| INPUT-002 | Gameplay input suppressed while text input/menu is focused | P1 | In Progress | Library search input regression test | M2 |
| PERF-003 | Repeated module changes do not leak loops/listeners/resources | P1 | In Progress | `getDiagnostics()` before/after 10× load/unload | M2/M6 |
| CAT-001 | Full 16-game portfolio metadata (3 playable + 13 locked) | P1 | In Progress | Library inspection: zero fake playability | M2 |
| CREATOR-004 | Creator Lab rejects invalid declarative level paths | Future P1 | Planned (M8) | Validator + test-avatar run | Post-launch |
