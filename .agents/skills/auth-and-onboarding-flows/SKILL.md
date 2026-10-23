---
name: auth-and-onboarding-flows
description: "Use when building sign-in, verified email, profile setup or target editing."
---

## CURRENT APPROVED GLASS / CARDS / MOTION — SINGLE AUTHORITY (23 OCT 2026)
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

# auth-and-onboarding-flows

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: If onboarding/profile flows invoke short confirmations, use FloatingModal no X; sustained configuration uses FixedModal, protecting unsaved input. Camera profile capture is FullscreenCamera. Do not add provider or authentication methods. Source: `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. Current delivery updates instructions only; `WORKFLOW_A_STRICT_DIRECT_MAIN` unchanged.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for UI/material/motion changes. For auth/onboarding controls specify true native iOS interaction/motion first and parity on web/PWA/Android without changing validation or providers. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains mandatory and native device verification remains an independent gate.

## Trigger
Use when building sign-in, verified email, profile setup or target editing.

## Prerequisites
Read onboarding, BMR engine and historic target canonical specs; no production auth credentials.

## Procedure
1. Model verified email, birthday, explicit BMR sex, height, current weight, activity, goal and target weight as typed fields.
2. Keep profile, computed recommendation and applied target history separate; never rewrite earlier target versions.
3. Implement accessible validation, user controlled edit, back, retry/resume, offline/error states with test fixtures.
4. Test edge birthdays, target versions, user correction, auth failure and no unauthorized live writes.

## Output
Connected auth→onboarding flow with target contracts and deterministic tests.

## Acceptance
All mandatory inputs protected; every historical daily target remains as applied on that date.

## Recovery
Reopen failing step from saved fixture and add reproduction for resume/back policy.

## Anti-pattern
Do not interpret weekly goal pace as weekly weigh-in requirement.

## Example
Returning user resumes target review and can modify macros without changing previous days.
