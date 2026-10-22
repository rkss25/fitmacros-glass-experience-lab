---
name: performance-cost-and-reliability
description: "Use for slow startup, web bundle, Firestore query costs, catalog sizes and error handling."
---
# performance-cost-and-reliability

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Performance-check backdrop blur and native interactive modal motion for Floating, avoid expensive nested shadows/rings. FixedModal must scroll/keyboard-manage safely; anchored collision recomputes on viewport changes without loops. Reduced Motion/Transparency honored; device claims require evidence. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. This docs-only change is not a native/UI test; `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any UI/material/motion changes. Evaluate native iOS Liquid Glass/interactive motion and web/Android fallbacks by real performance evidence; avoid costly excessive blur, shadows, decorations. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays the active delivery policy and all untested native behavior remains NOT TESTED.

## Trigger
Use for slow startup, web bundle, Firestore query costs, catalog sizes and error handling.

## Prerequisites
Benchmark same build/device/network with repeatable settings, note missing baselines.

## Procedure
1. Capture start/render metrics and web bundle size; measure actual queries, listeners and retries.
2. Bound catalog payloads, normalized cache, offline consistency and retry backoff; check worst-case memory.
3. Model Free/Premium network and provider calls from actual counters rather than speculative money totals.
4. Add performance regression fixtures, telemetry budget and graceful failure behavior.

## Output
Measured baseline, bottleneck reproduction, diff and cost impact estimate.

## Acceptance
No invented ms/$ targets and no unbounded requests or lost log state.

## Recovery
Revert aggressive optimization and compare stable baseline and regression trace.

## Anti-pattern
Do not optimize random components without a measured bottleneck.

## Example
Search requests debounced locally with one bounded online miss and no AI.
