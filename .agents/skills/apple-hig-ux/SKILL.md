---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---
# apple-hig-ux

## Trigger
Use for screen flows, labels, hierarchy, navigation, content density and interaction states.

## Prerequisites
Read affected spec and current Apple HIG; review real reference imagery without copying.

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
