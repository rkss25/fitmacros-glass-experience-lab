22 OCTOBER 2026 — NEWEST PROTECTED GLASS LAB CONTRACT (OVERRIDES CONFLICTING HISTORICAL WORDING)
FloatingModal must never darken or globally blur the screen; its anchored menus must flip before display and reserve the complete floating bottom navigation plus gap. FixedModal backdrop darkens immediately; ONLY its bottom sheet moves; header shares the gradual top blur and scroll-driven title shrink. Left X; right green Check only for an editable save, Share for Nutrient Totals, and no inert actions. Food Details is an editable FixedModal preserving one diary entry ID and food nutrient snapshot with serving/meal dropdown/date; Nutrient Totals is read-only FixedModal with actual Share, one three-mode percentage dropdown, and 37 truthful nutrient slots. Both use identical Edit Goals-style white expandable category cards; Core Nutrition opens first. Disclosure height/chevron animate accessibly including Reduce Motion; empty meals show no chevron. Floating confirmations are compact, left-aligned and use identical silver-gray selection material on both action surfaces, destructive red TEXT only. Keep Food Logs metric popup floating, glyph beside title, period pill outside chart card, no redundant heading/goal. Insights selected interval and target belong in top hero; exactly five ranked foods plus real Others, one decimal shares. Native Liquid Glass, 285ms navigation glide, gradual top blur, date-selected diary authority, snapshot provenance, 37 unknown-versus-zero semantics, historical goals and 12,682 USDA records remain protected. This is a Lab-only implementation constraint, not permission for backend work, broad rewrite or dead code removal. Earlier contradictory design/status lines below are SUPERSEDED but retained as history. Validation, exact GitHub main release, Vercel and native/user visual gates must be reported separately.

## Typecheck correction — 22 October 2026
The next GitHub validation confirmed lint PASS and surfaced three TypeScript errors: `useKeyboardHeight` needed the FixedModal visible argument, and an escaped newline left `fadeBottom` inside a comment in `Shell.tsx`. Both source issues were corrected. The exact export/browser status of the following commit must be verified from CI and Vercel; user visual acceptance remains pending.

## Corrective CI follow-up — 22 October 2026
The first direct-main source delivery (`25705443d4d6f8772635b7cf59070160e9d22f4d`) was **Vercel ERROR** and its GitHub validation failed lint (two `react-hooks/set-state-in-effect` errors plus three lint warnings). The corrective revision removes the synchronous anchor/discard effect setters, stabilizes the gesture dismiss callback, captures the trigger node safely for focus restoration and removes the unused logging import. The first CI verified agents/workflow, five foundational tests and USDA data; it did not reach typecheck, app tests, export or browser suites. Those must be checked after this correction; never treat the original failure as a PASS.

# fitmacros — Canonical Modal Source Implementation
Date: 22 October 2026
Execution: WORKFLOW_A_STRICT_DIRECT_MAIN
Baseline: 4f7aa1a518298ae36afd208d7a4c0055ec2e2d63

## Source ownership map

- `src/ui/ModalPresentation.tsx`: the **two** public presentations, `FloatingModal` (center/anchored) and `FixedModal` (bottom-attached). Shared platform overlays, dismissal gesture, keyboard/safe-area, focus restoration, reduced-motion, accessibility roles and dirty-draft confirmation.
- `src/ui/modalGeometry.ts`: pure viewport-safe anchored placement with upward flip when a trigger is near the bottom.
- `src/ui/GlassSurface.tsx`: single material rendering owner, guarded native iOS Expo Liquid Glass and restrained web/Android fallback; `ReflectiveRim` shared by frosted popups and solid selected-date/green confirmation control.
- `src/ui/FullscreenCamera.tsx`: dedicated immersive camera presentation retaining shared `CameraCapture`, barcode mode, manual UPC/EAN entry, photo/gallery handling.
- `src/ui/NutritionFacts.tsx`: 37-nutrient semantics unchanged; old `OverlaySheet` geometry branches removed; Nutrient Totals uses Floating.
- `src/ui/GoalWeekSheet.tsx`, `MealCopySheet.tsx`, `VoiceRecorderModal.tsx`: Floating for short information, week selection/copy and speech; no floating close X.
- `src/ui/MealSection.tsx`: contextual anchored Floating More Actions from meal ellipsis with **implemented** Copy and Delete All.
- `app/today.tsx`: centered Floating food-detail and compact individual/meal delete confirmations. Cancel and destructive controls share neutral surface; destructive label/color only; dismissal does not mutate.
- `src/ui/WidgetManager.tsx`: Fixed full-width configuration with stateful draft and guarded dismissal, real widget metric editing/save.
- `src/ui/LoggingModal.tsx`: Fixed for food selection/review; separate FullscreenCamera for capture; voice remains a nested Floating.
- `app/food-log.tsx`: Fixed serving/editor form; nested Floating explicit delete.
- `app/manual.tsx`: Fixed manual-food editor with protected draft and real save.
- `src/ui/Shell.tsx`: Floating notification/feedback, compact date binary visibility, progressive top fade bounded above date strip, bottom-nav animation retained.
- `app/metric.tsx`: Insights period navigation moved immediately below/outside chart; chart/goal math unchanged.
- `src/ui/DayCarousel.tsx`: directional rim on solid green date selection; same date authority/navigation.

## Current source contracts

Exactly two general-purpose modal presentation components and the dedicated camera exception. `OverlaySheet` and the independent custom logging/voice/menu/serving modal geometry owners were retired. Native Liquid Glass availability remains guarded by supported SDK/runtime checks; a Safari PWA uses web fallback material, not UIKit. Fixed Check is solid fitmacros green with white glyph, not translucent green. Shared popup reflects at its upper curve, not around its full perimeter.

## Evidence and open validation gates

- This is a source implementation candidate, **NOT** native, browser visual or user acceptance.
- This direct GitHub API working copy cannot execute `npm run workflow:verify`, `npm run agents:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app` or `npm run build:web` locally before the direct-main commit because it has no on-disk dependency checkout. Do not record PASS.
- A focused source contract test adds placement/flip, two-modal, destructive actions, camera and period-nav checks. Existing GitHub main push workflows are permitted to validate after the single final commit; check actual run results separately.
- Native iOS 26+ interactive Liquid Glass, Android fallback, iPhone Safari/PWA real gestures, accessibility/keyboard/back handling and full screenshot comparison require actual device/browser evidence; NOT TESTED until run.
- Final visual acceptance remains with the user. Vercel READY, if achieved, is not visual acceptance.

## Manual acceptance walk-through

1. Food Logs: open deletion confirmation; tap outside and drag down (no delete); use Cancel and explicit Delete; check Delete All only affects the chosen meal and day.
2. Trigger each meal ellipsis near top/bottom; confirm the anchored popover flips and only Copy and Delete All appear; copy to several dates retains originals and nutrient snapshots.
3. Open metric detail and nutrient totals; verify margins/no X and all 37 values remain legible without scrolling the compact chart view.
4. Edit widget layout then dismiss to see explicit Discard Changes protection. Reopen, reorder/add/remove and save with solid green/white Check.
5. Use Plus logging, manual and serving editors including invalid values and errors; open dedicated camera/barcode, enter barcode manually, use native photo picker; preserve selected day.
6. Swipe week and check actual records change; watch compact date appear fully at obscuration threshold. Top fade should end above solid green selected highlighter and bottom navigation should continue gliding.
7. Insights: inspect the Weekly/Monthly/Yearly pill and chart: date range navigation is below the chart card, goal reference, contributors and axis bounds unchanged.

## Follow-up quality work

Source/runtime validation and independent visual review are mandatory before promotion to accepted. If CI reports compile or test errors, correct them with the same Workflow A in a new bounded ticket without overwriting unrelated changes or mislabeling an unrun check. Do not modify `fitmacros-prod`.
