---
name: architecture-and-typescript
description: "Use for app scaffold, feature boundaries, typed data models or refactor review."
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** Read `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md` first. Work only on native iOS presentation, while preserving RN/Expo domain/data/routing and required Metro/pod/autolinking dependencies. The Android/web/PWA visual fallback and design parity workflow in historical `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is superseded. Keep distinct calendar, Logs week, DOB wheel; three modal variants; grouped glass header, single glass Check/Today variants; three native tabs plus prominent Plus. No screen clones, parallel native feedback, detached Plus or silent iOS calendar fallback. Source-only work is not native build/device PASS; follow Workflow A guard and record outstanding gates.

> **16 NOV 2026 — MANDATORY OWNER-FIRST RULE:** Read [Shared Component Ownership](../../../docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before changing any UI. On the current native iOS-first Expo/RN + SwiftUI/UIKit hybrid, one canonical iOS component per semantic role must serve all consumers. Inventory owner/callers/duplicates first; fix once and migrate all callers. No screen-local clones or silent React Native fallback on iOS; preserve other platforms without actively redesigning them. Source checks are not device/user acceptance. Historical contradictory text in this skill is superseded.


## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical architecture-and-typescript skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for app scaffold, feature boundaries, typed data models or refactor review.

## Prerequisites
Read `docs/ARCHITECTURE.md`, product contract and affected old production types only as reference.

## Procedure
1. Keep `app/` routes thin; separate feature UI from pure domain, data repository ports and platform adapters.
2. Use strict TypeScript, explicit error/result types, null-vs-zero semantics, deterministic dates and injected clock/IO.
3. Run `npm run validate`; once `app/` exists this triggers lint, type, test, Expo dep check and web build. Add focused contract tests.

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
