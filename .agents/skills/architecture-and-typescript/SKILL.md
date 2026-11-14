---
name: architecture-and-typescript
description: "Use for app scaffold, feature boundaries, typed data models or refactor review."
---

> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheets are authoritative. No app-authored native glass capsule/spring, day-highlighter, bespoke calendar, forced menu indicator state or native animation durations. Preserve the React Native/Expo+SwiftUI/UIKit hybrid, fitmacros functionality/content, native iOS-only target, native tabs+prominent Plus and one shared segmented owner. Older conflicting visual/parity requirements below are **HISTORICAL**. See [current policy, source owner migration and OPEN P1 Shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); never infer iPhone PASS from source.


## Historical architectural context (11 November 2026; superseded by current Apple iOS policy)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is retained for provenance only; do not follow its cross-platform visual requirements. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical architecture-and-typescript skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for app scaffold, feature boundaries, typed data models or refactor review.

## Prerequisites
Read `docs/ARCHITECTURE.md`, product contract and affected old production types only as reference.

## Procedure
1. Keep `app/` routes thin; separate feature UI from pure domain, data repository ports and platform adapters.
2. Use strict TypeScript, explicit error/result types, null-vs-zero semantics, deterministic dates and injected clock/IO.
3. Run `npm run validate` and the iOS JavaScript bundle on an executable Node/Expo environment. Keep iOS native compilation and device acceptance separate; never run a web build for the current Lab.

## Output
Typed feature/API contract, ADR if needed, actual tests and rollback impact.

## Acceptance
No parallel Brain formulas or circular feature ownership; new platform flows share domain policy.

## Recovery
Revert narrow change, isolate adapter or dependency, add failing reproduction then fix.

## Anti-pattern
No premature microservices, second navigation framework or untested type assertions.

## Example
Target service computes calories once; food log screen only displays its typed view model.
