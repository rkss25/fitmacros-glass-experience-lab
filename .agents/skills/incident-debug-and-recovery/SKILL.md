---
name: incident-debug-and-recovery
description: "Use on broken web/native UX, failed CI or unexpected production-like incident."
---

# Canonical incident-debug-and-recovery skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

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
