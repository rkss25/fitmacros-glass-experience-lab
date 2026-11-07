# Glass Lab — Active handoff

**Date:** 7 November 2026. **Repository:** `rkss25/fitmacros-glass-experience-lab` main. **Workflow A is the default**, GitHub direct; **Workflow B requires explicit user selection**. **Latest user-accepted implementation:** `6c5fa4d183552752793447760e23abbfcd29eb2c`; re-pin live main on each future task.

## Required read order

1. [Agent entry](../AGENTS.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md), [current approved preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md).
2. [Current state](CURRENT_STATE.md), [decisions](DECISIONS.md), [quality gates](QUALITY_GATES.md), [cleanup ledger](CLEANUP_LEDGER.md), selected canonical skills.
3. Complete current affected source/consumers at pinned SHA and actual executable tests. Use dated docs only for provenance.

## Latest implemented source direction (not visually approved)

- Native iOS five tabs Logs/Insights/+/Outlook/Library, one system SwiftUI interactive glass header, and native date/Toggle selectors retained.
- FixedModal for Copy/Move/Copy Day aligns one point above measured header without hiding/unmounting it; Go to Date remains content-sized non-scrollable FloatingModal calendar.
- Shared 44pt modal X/Check target 16pt fallback/17pt native clearance, retaining original modal header heights, platform-specific shell corners, safe areas and title centering.
- Fallback floating and header-action region motion uses one usePressPop owner and shared 190ms feedback; native system glass motion is untouched, browser Share retains synchronous activation.
- FoodNoms neutral surfaces + fitmacros blue accent; domain/nutrition/copy snapshots stable. **These are source-level outcomes; user still needs to accept rendered visuals.**

## 6 November — latest whole-capsule fallback correction

**Pinned starting main:** `e1f6cb2d5b20706ab89ef3d82bbbbc693103dfee` (the previously verified governance cleanup). The older governance-only cleanup has completed and its historical evidence remains under `docs/GOVERNANCE_RECONCILIATION_2026-11-04.md`. This corrective implementation is separately user-authorized.

- Preserve the one native SwiftUI system-owned interactive glass capsule, native Menu, five native tabs, current route registration and all modal/date/theme/domain behavior. Do not replace native glass or modify `fitmacros-prod`.
- All fallback header configurations (one, two, three or four actions) grow one shared glass surface and all glyphs, halo/rim and whole-surface bloom. The visible material scales uniformly 1.13x outside its stable layout slot while 44pt action Pressables stay in a separate untransformed hit layer. The existing capsule width transition is unchanged; **no per-icon glow circles or 38pt wrappers**. Native supported iOS remains system-owned.
- Use existing `usePressPop`/190ms lifecycle. On route or material owner change cancel old feedback and deferred commands. Browser Share remains synchronous. Functional menu toggles prevent rapid-tap stale state; unavailable/reduced-transparency iOS joins the same RN fallback popup as web/Android while supported native iOS keeps its SwiftUI Menu.
- Source and browser tests guard whole-capsule growth/full-surface shine, stable 44pt action targets and route changes, including the formerly incorrect old-route browser expectations. Never restore the old static grouped-capsule and per-icon circle assertions.
- Validate the complete detached Workflow A candidate before one guarded non-force main publication. Verify final exact-SHA Vercel status. No dependency, native, tabs, modal or domain code changes.

## Outstanding acceptance

- User accepted the November 6 whole-capsule fallback header on November 7. Swift native compilation, native iPhone and Android and a separate modal-position/tap visual acceptance remain **NOT TESTED / PENDING** until verified.
- Run `npm run audit`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser` when an authorized environment permits. Report each unexecuted gate NOT TESTED.
- Publish only by detached Git-object candidate and one guarded non-force main update; verify exact Git SHA/Vercel status. A Vercel READY web export does not imply native or visual acceptance.

**Historical handoff sequence:** [archived original state and handoff](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).

## Next delivery: 7 November FixedModal/FloatingModal interaction consistency
- Pinned starting main `6c5fa4d183552752793447760e23abbfcd29eb2c`; re-read current main before any release. **Source change limited to** `src/ui/ModalPresentation.tsx`: move FixedModal fallback PanResponder to title (native already title-only), leave X/Check outside the drag responder. Add a stable header testID for browser verification.
- Geometry is already shared through `headerMaterialMath.ts`: no formula or layout change warranted from code evidence. Add width/safe-area tests and real-render/browser assertions for both modal types, first-tap X/Check and independent title centering. Preserve all height/curve/title/scroll/calendar semantics.
- Update active tests/docs and canonical UI guidance, never alter accepted whole-capsule header, native SwiftUI, tabs or domain. Publish via Workflow A after complete candidate diff and source checks, verify exact-SHA Vercel. Run native/Android/accessibility/user visual gates only with actual evidence.
