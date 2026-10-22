---
name: incident-debug-and-recovery
description: "Use on broken web/native UX, failed CI or unexpected production-like incident."
---
# incident-debug-and-recovery

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: When resolving modal issues, debug anchor layout/keyboard, scroll-drag arbitration, focus/backdrop and dirty-state lifecycle in canonical Floating/Fixed primitives; don't add extra modal variants or shadows and don't silently discard diary changes. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md` for scoped UI tasks. **WORKFLOW_A_STRICT_DIRECT_MAIN** active, current change docs-only.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any UI/material/motion changes. For glass regressions debug canonical material/runtime branch rather than piling on outlines/glows; preserve route/date/entry functionality. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays the active delivery policy and all untested native behavior remains NOT TESTED.

## Trigger
Use on broken web/native UX, failed CI or unexpected production-like incident.

## Prerequisites
Collect exact bad SHA, expected vs actual output, reproduction and previous known-good state.

## Procedure
1. Reproduce with logs/test/screenshots; isolate first divergent commit and failing state.
2. Fix smallest root cause, add regression test, run foundation and affected platform gates.
3. After authorized Lab release, confirm deployed SHA, route interaction and absence of regression.
4. Update handoff with cause, rollback/restore reference and prevention check.

## Output
Repro evidence, causality, minimal diff, regression and release result.

## Acceptance
Observed failure resolved on same surface without an unrelated redesign.

## Recovery
Revert bad Lab commit safely with fast-forward revert; investigate before another fix.

## Anti-pattern
Never react to a crash with speculative styling changes or fake test result.

## Example
Login redirect loop: test deep links and auth guard, not color palettes.
