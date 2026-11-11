# fitmacros Glass Experience Lab - agent entry

**Source of truth:** current GitHub `rkss25/fitmacros-glass-experience-lab/main`, never `fitmacros-prod`. This isolated Expo SDK 58 Lab is local-demo only.

## Read order and authority
1. Latest explicit user decision, then [native-first/shared-experience master plan](docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [active engineering](docs/ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](docs/SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](docs/IMPLEMENTATION_PRESERVATION_REGISTER.md), [quality gates](docs/QUALITY_GATES.md).
2. Pin actual main SHA/tree and read affected app/src/consumer code, current screenshots and relevant current skills. Dated documents, old audits and snapshots are historical evidence, not active design mandates.
3. Workflow A is the default: read [direct-main skill](.agents/skills/github-direct-main-delivery/SKILL.md), stage detached Git tree/commit and publish ONE guarded non-force main update. Workflow B requires explicit user selection and its [local skill](.agents/skills/github-connected-local-delivery/SKILL.md). Preserve both upstream skills byte-for-byte. Never automatically change workflows.
4. Existing 8 roles and 20 skills remain canonical. No GitHub Actions, new Vercel Sandbox, unrequested branches, PRs, local clone in Workflow A or production changes.

## Architectural decision - 11 November 2026
- **One premium fitmacros design and functional structure across all platforms.** Reuse feature logic/data/state, layout hierarchy, theme semantics, ordinary non-glass animations and responsive feedback wherever appropriate.
- **Native iOS:** Apple SwiftUI/UIKit system controls and their default Liquid Glass, menus, lists, sheets, pickers, feedback and transitions whenever feasible; custom native effects only for documented necessity or user approval.
- **Fallback:** equally polished and functional; no custom Liquid Glass optical imitation, halo/rim/glow or glass-specific timing. Keep shared purposeful screen/data transitions, everyday tap/selection feedback and fitmacros identity.
- Contextual menus and page lists are DIFFERENT roles; never force `GroupedMenu` to copy `ListGroup` anatomy. Do not turn all text bold or make every interaction use the same animation.
- Existing source may still implement obsolete fallback glass: **audit and migrate in phases**; do not call the architectural approval a completed UI change. No blanket rollback or feature deletion.
- Five native tabs Logs/Insights/+/Outlook/Library; preserve valid Copy/Move/Copy Day, graphical date/native Toggle controls, data and source-log identity, blue accent #007AFF/#0A84FF and nutrient palette. Protected modal placement and accessibility remain requirements; use system presentation defaults where possible.

## Development and evidence
UI exploration does not require a new permanent test on every change. Remove unapproved fallback visual-contract assertions; retain business/domain/persistence and safety regression coverage plus typecheck, lint and builds. Rendered screenshots, real tap/gesture behavior and actual native-device acceptance are authoritative for UI. Separate SOURCE, TEST, VERCEL, SWIFT, IPHONE, ANDROID/PWA, ACCESSIBILITY, USER VISUAL ACCEPTANCE. Unexecuted = NOT TESTED. No new touched-scope console/accessibility warnings.

See [handoff](docs/HANDOFF.md), [current state](docs/CURRENT_STATE.md), [decisions](docs/DECISIONS.md), [cleanup](docs/CLEANUP_LEDGER.md) and [workflow instructions](docs/DEVELOPMENT_WORKFLOWS.md).

## Phase 2 source completion and explicit native exceptions — 11 November 2026
The user approved completing Phase 2 source before physical device tests. The current Phase 2 batch implements system SwiftUI Settings/Library grouped List/Section, simple Notifications native BottomSheet, retains five NativeTabs, native header/Menu/Toggle/DatePicker, secondary page Create SwiftUI Button and native dirty Alert. `Shell scrollContent={false}` prevents nesting RN scrolling with SwiftUI List; native header lets Apple's Reduce Transparency own rendering. Shared navigation/feature state and fallback page anatomy are preserved. See [source/exception record](docs/PHASE2_NATIVE_SYSTEM_OWNERSHIP_2026-11-11.md) and [physical iPhone QA](docs/PHASE2_IPHONE_DEVICE_TEST_MATRIX_2026-11-11.md). Complex task modals and custom RN sticky title are deliberately retained for preservation/Expo Router embedding reasons. **SOURCE implementation does not imply Swift compile, physical device or user visual PASS.** No premature visual contract tests; Phase 3 shared ordinary motion and Phase 4 premium fallback optical cleanup are still pending.

## 11 November screenshot feedback superseding prior Phase 2 assumptions
The latest screenshot corrective register is [docs/PHASE2_SCREENSHOT_CORRECTIVE_2026-11-11.md](docs/PHASE2_SCREENSHOT_CORRECTIVE_2026-11-11.md). User did NOT accept full Phase 2 visual parity merely because Vercel built. Preserve original Library/quick-action icon semantics across platforms, full-content popup separators, no pressed fill on section disclosure, all Widget Manager groups initially expanded, and restrained Foodnoms-comparable type hierarchy. First five screenshots are web fallback, remaining five native iPhone. Native menu icon rendering, press feedback and type parity require actual user device review. No new arbitrary style-contract tests; later phases remain pending.
