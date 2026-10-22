---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---
# apple-hig-ux

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Classify by interaction length, not screen size: short Floating (center or intelligently anchored; no X, dismiss outside/action/drag); sustained Fixed (bottom-attached ~90% full-width, X + solid green white Check); camera full screen exception. Protect focus/gesture/safe area and dirty edits. Use Foodnoms action popover as a style/placement reference without copying assets. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. **Source migration candidate implemented 22 October; browser/native/user acceptance remains pending;** `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Consult `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for any UI/material/motion changes. Define native iOS touch behavior/material/motion first, then faithful platform fallbacks; content remains calm and accessible. Remove bottom blur-fade and strengthen calibrated gradual top blur during the next authorized UI correction. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains the development/release workflow; native PASS needs real runtime evidence.

## Trigger
Use for screen flows, labels, hierarchy, navigation, content density and interaction states.

## Prerequisites
Read affected spec and current Apple HIG; review real reference imagery without copying.

## Food Log visual-review correction (20 October 2026)
Study the real current Foodnoms diary and Apple HIG **before** choosing the next layout. One screen ticket at a time: Food Log / Today first; then Food Log search; then portion editor. Preserve accepted app behavior and fitmacros branding; do not import branded assets. Prepublication test real accessible desktop/mobile interactions. The user gives final visual approval **on the deployed Lab**, not from maker assertion or unit tests.

## Procedure
1. Identify one primary task, primary action, secondary actions and predictable back/cancel behavior.
2. Specify loading/empty/error/retry/offline and accessible keyboard/focus/touch behavior, safe area and text scaling.
3. Keep copy brief and form labels explicit; favor content hierarchy over glass effects, ornament or repeated headings.
4. Hand an implementable flow/state contract to engineers; leave ordinary spacing/color decisions to specialists.

## Output
Compact task/flow contract, platform adaptation notes and usability risks.

## Acceptance
Intuitive completion/recovery with visible control state, screen-reader clarity and no function loss.

## Recovery
Observe actual user path, simplify affordance, revise contracts and reproduce in browser.

## Anti-pattern
Never demand approval for every minor placement or mimic iOS pixels on Android.

## Example
Onboarding email verified, birthday invalid, retry and resume are all specified states.
