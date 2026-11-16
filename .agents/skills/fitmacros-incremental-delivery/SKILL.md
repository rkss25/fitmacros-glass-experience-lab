---
name: fitmacros-incremental-delivery
description: Shared Lab prerequisite for safe scoped implementation under exactly one user-selected upstream delivery skill (A default; B explicit opt-in).
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** The approved React Native/Expo + SwiftUI/UIKit hybrid is now iOS-only. Consult `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md` before source changes. Retire Android/web/PWA renderers, design parity and Vercel deployment instructions from active scope; older `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` fallback policy is historical. Preserve business data/persistence, native Expo modules, signing and RN infrastructure. One canonical UI owner per semantic responsibility: Logs week versus general calendar versus DOB wheel; three modal variants; grouped native header, glass single-action/Check/Today and ordinary matte controls; NativeTabs 3 destinations plus prominent Plus. No competing gestures, label swaps on press hold, or silent native-to-RN calendar fallback. Distinguish source review from actual CocoaPods/Xcode/iPhone install and user acceptance. Workflow A is guarded, no forced main edits.

> **16 NOV 2026 — MANDATORY OWNER-FIRST RULE:** Read [Shared Component Ownership](../../../docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before changing any UI. On the current native iOS-first Expo/RN + SwiftUI/UIKit hybrid, one canonical iOS component per semantic role must serve all consumers. Inventory owner/callers/duplicates first; fix once and migrate all callers. No screen-local clones or silent React Native fallback on iOS; preserve other platforms without actively redesigning them. Source checks are not device/user acceptance. Historical contradictory text in this skill is superseded.


## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Glass Lab incremental delivery

## Trigger
For explicitly authorized implementation after the development-alignment prerequisite.

## Prerequisites
Read `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/dev-rule/engineering-constitution.md`, `../fitmacros-development-alignment/SKILL.md` and the selected unchanged canonical skill: `../github-direct-main-delivery/SKILL.md` by default (A) or `../github-connected-local-delivery/SKILL.md` only when explicitly requested (B).

## Procedure
1. Reconcile complete relevant source under the selected skill: pin current GitHub `main` for A, or inspect the user's real local checkout plus live `origin/main` for explicitly selected B.
2. Make only approved changes. Correct the canonical component once, migrate and verify every relevant consumer, and reject duplicate native iOS renderers or silent native-to-RN fallback. Preserve unrelated Lab behavior and Android/web fallback without redesign.
3. Review exact file list and negative assertions for unwanted design, source, generated artifacts and schema drift.
4. Run executable tests if a suitable execution environment exists. Do not report unrun local npm tests as PASS.
5. Follow ONLY the selected upstream canonical skill: A uses complete Git blobs/tree, detached candidate, concurrency check and ONE guarded non-force ref update; explicitly selected B preserves local changes, validates locally and uses one safe ordinary non-force Git push. Never activate both or switch automatically.
6. Report GitHub CI, existing Vercel deployment, native QA and user approval separately.

## Output
Proposed changes, owners, actual validation evidence and publication record.

## Acceptance
Bounded, verified single safe commit to `main` through exactly the authorized workflow, without PR/branch, force push or product regressions.

## Recovery
On a moved HEAD or known mandatory failure, halt publication; preserve newer valid source and revalidate.

## Anti-pattern
Do not define a third GitHub release method, demand a git clone for A, automatically activate Workflow B, or substitute sandbox development. B needs explicit user selection.

## Example
A governance-only correction updates agent routing and validators without touching app code and delivers via default A's guarded Git-object transaction, unless the user explicitly selected B's safe local-Git delivery.
