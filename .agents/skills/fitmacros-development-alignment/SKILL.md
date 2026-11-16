---
name: fitmacros-development-alignment
description: Shared Lab prerequisite for both exact-copied upstream GitHub workflows; reconcile source and architecture without importing production Preview rules.
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** The approved React Native/Expo + SwiftUI/UIKit hybrid is now iOS-only. Consult `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md` before source changes. Retire Android/web/PWA renderers, design parity and Vercel deployment instructions from active scope; older `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` fallback policy is historical. Preserve business data/persistence, native Expo modules, signing and RN infrastructure. One canonical UI owner per semantic responsibility: Logs week versus general calendar versus DOB wheel; three modal variants; grouped native header, glass single-action/Check/Today and ordinary matte controls; NativeTabs 3 destinations plus prominent Plus. No competing gestures, label swaps on press hold, or silent native-to-RN calendar fallback. Distinguish source review from actual CocoaPods/Xcode/iPhone install and user acceptance. Workflow A is guarded, no forced main edits.

> **16 NOV 2026 — MANDATORY OWNER-FIRST RULE:** Read [Shared Component Ownership](../../../docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before changing any UI. On the current native iOS-first Expo/RN + SwiftUI/UIKit hybrid, one canonical iOS component per semantic role must serve all consumers. Inventory owner/callers/duplicates first; fix once and migrate all callers. No screen-local clones or silent React Native fallback on iOS; preserve other platforms without actively redesigning them. Source checks are not device/user acceptance. Historical contradictory text in this skill is superseded.


## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Glass Lab development alignment

## Trigger
Before any implementation, bug fix, architecture or governance change. This shared prerequisite serves both unchanged canonical workflows and is NOT another release method.

## Prerequisites
Read `docs/dev-rule/engineering-constitution.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `AGENTS.md` and the explicit user ticket. Pin live Glass Lab `main`.

## Procedure
1. Identify repository, base SHA, approved scope and protected areas.
2. Declare responsibility, canonical owner, relevant consumers, any equivalent implementations, architectural layer and migration obligation.
3. **Required UI owner-and-consumer gate:** before editing, identify the canonical owner and platform adapter, search every active caller and duplicate renderer, and record the exact consolidation/migration. Stop rather than invent a screen-local replacement when this map is incomplete. Fix shared ownership once and migrate/verify all relevant consumers.
4. Preserve Lab UI contracts, product/domain and data semantics; do not copy production-only Modernization Preview constraints.
5. Distinguish SOURCE CHECK, EXECUTED TEST, CI, DEPLOYMENT, NATIVE, USER REVIEW statuses; unrun tests are NOT TESTED.
6. Route publication to exactly one explicitly selected canonical skill: `../github-direct-main-delivery/SKILL.md` by default (A), or `../github-connected-local-delivery/SKILL.md` only if the user selected B. Never switch automatically.

## Output
Pinned baseline, ownership matrix, exact bounded paths and validation plan.

## Acceptance
No competing source owner, speculative feature change, false evidence claim or workflow change.

## Recovery
Stop if live `main` changes; inspect/reconcile newer valid work and rebuild from its source.

## Anti-pattern
No shell Git clone prerequisite for Workflow A, Vercel Sandbox, PR, branch, production migration rule, force push or automatic Workflow B fallback. Explicitly selected B follows its own local Git checkout requirements.

## Example
A governance change identifies its validators and consumers, changes only those paths, verifies candidate diff, then follows the user-selected canonical workflow (A by default, B only by explicit request).

## Phase 6 shared responsibility guard — 13 November 2026
Current owner register and [41-ID source/acceptance matrix](../../../docs/PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md) are authoritative over historical design checkpoints. Single shared `ConfirmationActions` + existing `createSubmissionGate` serve Clear/Delete/Discard. Single active Settings via `app/settings-hub.tsx` + `MoreSheetContent` and native/fallback grouped page renderers replaces dormant MoreSheet presentation branches. Source consolidation does not imply a real Swift/iPhone/web/Android accessibility or user visual PASS. Preserve Workflow A canonical upstream skill byte-for-byte.
