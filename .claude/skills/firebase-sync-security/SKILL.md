---
name: firebase-sync-security
description: "Use for Firebase auth/rules, cloud personal histories, account sync and offline integrity."
---

## CURRENT APPROVED GLASS / CARDS / MOTION — SINGLE AUTHORITY (23 OCT 2026)
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

# firebase-sync-security

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA** is presentation only. Modal dismissal, draft save/check and Delete confirmations must preserve real data boundaries; this user decision does not authorize Firebase, production writes, auth or billing changes. Source: `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. Current delivery updates instructions only; `WORKFLOW_A_STRICT_DIRECT_MAIN` unchanged.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for UI/material/motion changes. Platform-native glass and motion are presentation concerns; this does not authorize production backend/auth/billing mutations. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains mandatory and native device verification remains an independent gate.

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
