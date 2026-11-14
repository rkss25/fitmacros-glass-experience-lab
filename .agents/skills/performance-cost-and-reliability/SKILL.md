---
name: performance-cost-and-reliability
description: "Use for native iOS startup, render performance, offline data costs, catalog sizes and error handling."
---

> **Current authority:** Follow docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, AGENTS.md and pinned native iOS source. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical where conflicting. Preserve the domain expertise below; no current web/Android/PWA/fallback or Vercel work.

## Historical architectural context (11 November 2026; superseded by current Apple iOS policy)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is retained for provenance only; do not follow its cross-platform visual requirements. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical performance-cost-and-reliability skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for measured iOS startup, SwiftUI Host/layout performance, data/retry cost, catalog sizes and reliable error handling.

## Prerequisites
Benchmark same build/device/network with repeatable settings, note missing baselines.

## Procedure
1. Capture startup/render/interaction metrics on the actual iOS build; measure listeners, queries, retries and memory before optimizing.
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

## Historical Phase 5 source evidence — 12 November 2026 (not a current fallback implementation ticket)
Inspect [Phase 5 findings and proof limits](../../../docs/PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Reuse the shared `interactionLifecycle.ts` AppState/blur recovery and `transparencyPreference.ts` accessibility store; do not reinstall listeners per control. The fallback tab capsule can animate, but its five transparent 44pt Pressables must remain fixed outside the transformed visual and keep semantic labels/selected state. Floating popups use title-only drag; anchored menus must be positioned before reveal; modals must recover translation and ignore stale closes. Log commits use the existing submission gate, preserving data semantics. These are SOURCE correctness improvements; do not claim real tap success, FPS or native accessibility before executing the final campaign. Preserve Apple's genuine SwiftUI/GlassView, all domain tests, ordinary shared screen transitions and the user's chosen development-first sequencing.

