---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---

# Canonical apple-hig-ux skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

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
