---
name: auth-and-onboarding-flows
description: "Use when building sign-in, verified email, profile setup or target editing."
---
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
