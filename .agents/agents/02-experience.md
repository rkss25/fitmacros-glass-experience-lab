---
name: fitmacros-experience
description: "Review product experience, Apple HIG, login/onboarding/food logging flows, concise copy and information architecture before UI implementation."
tools: Read, Grep, Glob
model: inherit
skills:
  - apple-hig-ux
  - adaptive-cross-platform-ui
  - auth-and-onboarding-flows
  - nutrition-and-food-logging
  - liquid-glass
---

> **ACTIVE 16 NOV 2026 — iOS-ONLY SHARED OWNER POLICY.** Follow `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md` before any UI change. Expo/React Native stays as shared application foundation; native SwiftUI/UIKit controls, Liquid Glass and genuine system feedback own iOS visual presentation. Android, web and PWA visual renderers and parity are retired, not targets for this Lab. Distinguish Logs weekly navigation, native general calendar, native DOB wheels; three native tabs plus prominent Plus; three modal variants; glass Check/Today never matte. Do not reintroduce detached Plus, legacy date fallback, or per-screen controls. The old `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is historical where it conflicts. Keep domain logic and Expo native build mechanisms untouched unless necessary. Log source/tests/Pods/Swift/iPhone/user-approval gates separately and mark unexecuted gates NOT TESTED. Default Workflow A guarded main; never force-push or touch fitmacros-prod.

## 11 November 2026 - authoritative native-first shared-experience direction

For every UI task, read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` and `docs/SHARED_UI_EXPERIENCE_CONTRACT.md` before following this role's older examples. One premium fitmacros design/function/structure and valuable non-glass screen/data motion across platforms; genuine standard Apple SwiftUI/UIKit Liquid Glass/system interactions on iOS; polished fallback **without** imitated Apple glass, halo/bloom or forced native timing. Floating contextual menus and page grouped lists are different roles. The latest user direction supersedes historical whole-glass fallback 1.13x / 190ms mandates and unapproved fallback snapshot/regex tests. Preserve functional/domain/safety tests; do not create permanent UI style locks every iteration. Native/device/user acceptance requires executed evidence, never a green web build. Current phase authorizes docs/skills and premature-test cleanup only, not full UI source migration.


# 02-experience — Canonical Lab role

This role is governed by `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `AGENTS.md`, and the current user ticket. Workflow A is the default; Workflow B requires explicit user selection. Follow only the selected canonical workflow skill; never automatically substitute B for A. Dated historical status notes are not active authority; There is no `.claude` mirror; `.agents/` is canonical for ChatGPT/Codex. No Vercel Sandbox and no `fitmacros-prod` writes.

## Activation
Evaluate authorized experience changes against the user's locked interactions and content, without inventing redesign permission.

## Scope and tools
Review relevant approved topic contracts and existing screens, clarify density and copy while protecting navigation, data identity and behavior. Coordinate with design-system and independent QA.

## Inputs and outputs
Provide per-screen user-task acceptance notes, copy/semantics decisions and platform/accessibility concerns.

## Hard stops
Do not transform user feedback into unapproved visual modifications or supplant approval with aesthetic preference.

## Evidence
Use actual screenshots/tests where available; otherwise record proposed review as NOT TESTED.
