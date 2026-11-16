---
name: firebase-sync-security
description: "Use for Firebase auth/rules, cloud personal histories, account sync and offline integrity."
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** Read `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md`. The current app target is iOS only: preserve all Expo/RN data, navigation, logic, persistence and native dependencies; render approved UI with genuine SwiftUI/UIKit. Android/web/PWA fallback UI and web release instructions in historical `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` are superseded. Use one canonical component per semantic role; the general calendar, Logs week, DOB wheel, contextual/bottom glass/fixed non-glass modal variants and glass Check/Today are intentionally distinct. Do not make page-level copies, custom parallel glass springs or unsupported native module assumptions. Record source verification, Pods, Xcode, iPhone install/QA and user approval separately.

## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical firebase-sync-security skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for Firebase auth/rules, cloud personal histories, account sync and offline integrity.

## Prerequisites
Separate approval required for live rules/functions; run local emulator for backend changes.

## Procedure
1. Map every collection to owner/authorization, server-owned paths, indexes and read/write query cost.
2. Implement idempotent write IDs, reconciliation, tombstones and cache strategy respecting Firestore native offline semantics.
3. Run Firestore emulator owner deny/allow tests, multidevice retry and historical target invariants.
4. Confirm Free and Premium can sync account histories, but only authorized premium actions differ.

## Output
Rules/API/migration impact, emulator results, query budget and explicit deploy hold.

## Acceptance
No cross-user reads, insecure backdoor or paid-expiry history loss; emulator evidence real.

## Recovery
Disable risky adapter in Lab, restore rules version in emulator and test failing case.

## Anti-pattern
Never publish prod Firebase changes from Lab or add a second unowned personal-data store.

## Example
Expired premium user still reads their saved food history and logs food.
