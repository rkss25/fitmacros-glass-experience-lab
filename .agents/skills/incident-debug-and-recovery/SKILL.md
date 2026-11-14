---
name: incident-debug-and-recovery
description: "Use on native iOS UX faults, failed source/build gates or unexpected Lab regressions."
---

> **Current authority:** Follow docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, AGENTS.md and pinned native iOS source. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical where conflicting. Preserve the domain expertise below; no current web/Android/PWA/fallback or Vercel work.

## Historical architectural context (11 November 2026; superseded by current Apple iOS policy)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is retained for provenance only; do not follow its cross-platform visual requirements. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical incident-debug-and-recovery skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use on broken web/native UX, failed CI or unexpected production-like incident.

## Prerequisites
Collect exact bad SHA, expected vs actual output, reproduction and previous known-good state.

## Procedure
1. Reproduce with logs/test/screenshots; isolate first divergent commit and failing state.
2. Fix smallest root cause, add regression test, run foundation and affected platform gates.
3. After authorized Lab GitHub delivery, confirm published SHA; verify native route interaction only on a real device build.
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
