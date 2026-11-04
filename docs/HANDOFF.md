# Glass Lab — Active handoff

**Date:** 4 November 2026. **Repository:** `rkss25/fitmacros-glass-experience-lab` main. **Workflow A is the default**, GitHub direct; **Workflow B requires explicit user selection**. **Pre-governance baseline:** `aebf4e7449b66082a0d186ba7125a0b46c9eb005`; re-pin live main on each future task.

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

## Governance cleanup authorized in this task

- Strengthen existing repo-audit-and-cleanup skill; no new skill/agent roles or new workflow.
- Reconcile instruction precedence and source-to-decision register. Clean active docs while preserving original governance chronology in [immutable historical Git-backed snapshots](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).
- Mark selected older modal/navigation/native/docs as historical evidence, not new binding authority. Update product/architecture links.
- Introduce governance consistency check and regression tests using existing npm scripts; do not touch app source, theme tokens, dependency versions, Firebase, native code or `fitmacros-prod`.
- If a current source discrepancy is found, record it; do not silently fix UI during docs cleanup.

## Outstanding acceptance

- Physical iPhone Swift compilation/native Liquid Glass and DatePicker, fallback mobile/desktop browser/PWA/Android, screen reader, reduced-motion/transparency, safe areas, rapid consecutive taps and visual comparison of header controls/modals remain **NOT TESTED / USER VISUAL PENDING** until real evidence.
- Run `npm run audit`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser` when an authorized environment permits. Report each unexecuted gate NOT TESTED.
- Publish only by detached Git-object candidate and one guarded non-force main update; verify exact Git SHA/Vercel status. A Vercel READY web export does not imply native or visual acceptance.

**Historical handoff sequence:** [archived original state and handoff](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).
