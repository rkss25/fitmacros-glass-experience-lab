---
name: incident-debug-and-recovery
description: "Use on broken web/native UX, failed CI or unexpected production-like incident."
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** The approved React Native/Expo + SwiftUI/UIKit hybrid is now iOS-only. Consult `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md` before source changes. Retire Android/web/PWA renderers, design parity and Vercel deployment instructions from active scope; older `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` fallback policy is historical. Preserve business data/persistence, native Expo modules, signing and RN infrastructure. One canonical UI owner per semantic responsibility: Logs week versus general calendar versus DOB wheel; three modal variants; grouped native header, glass single-action/Check/Today and ordinary matte controls; NativeTabs 3 destinations plus prominent Plus. No competing gestures, label swaps on press hold, or silent native-to-RN calendar fallback. Distinguish source review from actual CocoaPods/Xcode/iPhone install and user acceptance. Workflow A is guarded, no forced main edits.

## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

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
