---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---

## MOST RECENT USER LOCK (23 OCT 2026) — SINGLE AUTHORITY
Before any UI, glass or meal-menu work read `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`. Replaces conflicting old shrink/vertical lift, neutral edge gradient and food spotlight/trash rules. Neutral fallback hairline is bright like approved solid-green reference, fading halfway around curved corners, with subtle halo; do not change GREEN accent drawing. Any quick touch must show minimum motion; whole header pill grows, ONLY tapped icon's background shines, icons scale and remain SHARP; entire bottom-nav capsule grows subtly until nearly touching independent + button, indicator glides/stretches. Matte cards/food entries softly dim, goal values enter smoothly on date change. Food entry hold uses one compact anchored Copy / Move / Delete menu; meal ellipsis uses Copy All / Move All / Delete All; no preview spotlight, row trash, or helper text. Move retains original IDs and nutrient snapshot, Copy leaves originals, Delete confirms. Period tracks and nav pill #FBFCFD; weekly goal detail FixedModal. Native iOS testing deferred, real system glass preserved. Workflow A guarded main in Lab only, no production writes. Older contradictory paragraphs below are HISTORICAL.

## NEWEST USER-AUTHORIZED VIDEO-REFERENCE UPDATE — 23 OCT 2026
ACTIVE: `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends previous glass lock. Fallback floating GLASS controls GROW, SHINE and spring back around CENTER; no vertical position lift, no global shrink. Genuine native iOS glass stays system-native; native iOS device validation deferred. Back hold reveals truthful known destination. Matte #FBFCFD cards dim on press; food entry long-hold focuses its snapshot with Edit/Delete; anchored menus expand and settle elastically. Metric period TRACK and date-range PeriodNavPill use same matte #FBFCFD card surface. Bottom nav 285ms glide is protected, highlighter subtly stretches while moving, but fill is FLAT except genuine iOS glass in motion. Solid GREEN rim is protected. Food Logs GoalWeekSheet is a read-only FixedModal, not floating over bottom nav. Older contrary "no scale" or "LATEST" instructions are historical. Workflow A guarded main in LAB only; native/user QA separate.

## PREVIOUS MATERIAL BASELINE — AMENDED BY VIDEO MOTION UPDATE
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

## HISTORICAL 23 OCT — EARLIER DISCUSSION-ONLY GATE (SUPERSEDED BY AUTHORIZED IMPLEMENTATION TICKET)
Read docs/VISUAL_RECOVERY_APPROVAL_AND_NEXT_SESSION_2026-10-23.md FIRST; it SUPERSEDES older conflicting "latest" material text. The previous session authorized documentation only; the later user implementation ticket now authorizes this bounded correction. Complaint/screenshot/discussion/handoff is NOT approval to change UI or source. Discuss design first, then require explicit, newly granted named-scope implementation approval before code. User REJECTED generic button SHRINK, dull card fill, thick stacked translucent glass rims and always-glass period highlighter. APPROVED/PROTECT solid-green accent rim; flat date range and metric period TRACK; bottom-nav AND metric highlighters flat at rest everywhere, web/PWA/Android flat during slides, genuine eligible native iOS Liquid Glass only in motion. Card #FBFCFD, premium specular fallback and iOS-inspired elastic motion are LOCKED; numeric tuning/visual QA remain pending. Baseline app SHA e67880ca9afa0ebef2bc29ad816552ed949f4f81, browser 80 pass/4 fail/17 skip; Vercel READY not visually approved, native visual QA NOT TESTED. Workflow A guarded direct main on approved scope only; never fitmacros-prod. .agents/.claude mirrors byte identical.

SPECIALIST: User rejected generic press scaling below 1. Native Apple Liquid Glass should feel alive/spring-like using system interactions. Fallback motion must be discussed; do not guess new overshoot amplitude/timing or use shrink-on-press.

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
