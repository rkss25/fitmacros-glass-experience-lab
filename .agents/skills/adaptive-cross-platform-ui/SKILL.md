---
name: adaptive-cross-platform-ui
description: "Use for any destination on desktop, mobile browser, PWA, iOS or Android."
---

# Canonical adaptive-cross-platform-ui skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for any destination on desktop, mobile browser, PWA, iOS or Android.

## Prerequisites
Read flow contract and screen dimensions/input modes, then list task/data/action parity.

## Procedure
0. Read `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`; build a short same-data, role/owner/consumer matrix for every changed UI part. Classify each `Platform.OS` or platform-file visual exception by capability, safe area, responsiveness or input mode; unreasoned semantic divergence is a defect, not adaptation.
1. Map desktop columns/navigation, compact mobile thumb reach, installed PWA safe area, native keyboard/back stacks.
2. Share data and action ownership; permit appropriate placement/gestures by platform, not identical pixels.
3. Verify desktop+mobile Playwright routes and screenshots; inspect native when runtime exists.
4. Record differences and ensure there is no hidden action, horizontal overflow or clipped sheet.

## Output
Platform layout map and tested viewport/device matrix.

## Acceptance
Every destination/action reachable by touch, keyboard, pointer and native conventions.

## Recovery
Fix smallest incorrect layout/gesture and rerun both viewport smoke tests.

## Anti-pattern
Do not solve responsiveness only with CSS scale or force one navigation pattern everywhere.

## Example
Food log actions remain available as desktop toolbar or thumb-reachable mobile affordance.

## Library secondary pages and canonical navigation motion — 28 October 2026

Do not substitute a local `setCategory` screen swap for a secondary destination: Library Foods/Recipes/Meals are real `/library/[category]` routes using the shared `PageHeader` centered title, Back, Create and normal detail route stack, with no main bottom nav or action pill. The existing Profile route is the model; main Library participates in the current five-slot navigation (Logs, Insights, +, Outlook, Library). All secondary Stack destinations consume `transitions.detailPage` from `src/ui/interactionMotion.ts`. `FloatingModal` and `FixedModal` also consume the central `transitions.floating` and `transitions.fixed` role presets, respectively, keeping their different motions and native/Reduce Motion behavior. Never create one-off screen-specific or modal-specific durations. Lists and edit modals share `usePersonalLibraryItems` and `PersonalLibraryEditorHost`. See `docs/LIBRARY_SECONDARY_SHARED_TRANSITIONS_2026-10-28.md`.
