# fitmacros Glass Lab — Phase 1 native iOS lifecycle corrections
**Date:** 27 October 2026. **Workflow:** A. **Initial parent:** `c7e883e67abecf822658cccb3846cbdaf47e98a1`.
**Status:** source-only implementation candidate. Device evidence deliberately deferred to the user's single consolidated iPhone verification.

## Canonical owner and consumer migration
- `src/ui/ModalPresentation.tsx`: shared iOS conditional FixedModal retention; the native UIKit `Modal.onDismiss` event is the release point, preserving exit animation. Other platforms retain immediate conditional detach.
- `src/ui/WidgetManager.tsx`, `src/ui/GoalWeekSheet.tsx`, `src/ui/FoodDetailsSheet.tsx`: controlled `visible` and retained contents while iOS dismisses.
- `src/ui/MealDestinationSheet.tsx` and `app/today.tsx`: native retention across Copy and Move closure; no edits to diary writes, identity, goal calculations, or six-week 42-cell calendar.
- `src/ui/Shell.tsx`: on iOS, More destination route push runs only when native sheet dismissal is reported; return-to-More waits for the already established 220ms native detail-pop transition. Non-iOS immediately navigates exactly as before. Native tab glides do not start unused legacy 285ms animation.
- `app/metric.tsx`: stops the invisible metric-period JS spring on iOS. Existing non-iOS spring remains.
- `tests/app/iosNativePhase1Contract.test.ts`: positive and negative source contracts; not runtime tests.

## Preserved contracts
No other-platform appearance, press feedback, routing, 95% fixed-sheet sizing, native 90% sizing, production data/auth, dependencies, Firebase, new UI screens, glass optics, pan gestures, camera, speech, native build settings, or paid automation changes.

## Validation register
- Connector-backed source inspection: **SOURCE CHECK**.
- `npm run typecheck`, `npm run lint`, `npm run test:app`, physical device, Xcode build, voice/camera, accessibility, performance, web/PWA/Android regression and visual approval: **NOT TESTED**, unless separately evidenced after this checkpoint.
- Physical-device verification is deferred by user instruction to one final combined campaign. Device observations may require corrective commits; this document does not declare a native PASS.

## Combined device verification items
- Repeat Widget Manager, weekly Goals, Edit Food, Copy/Move opens/closes with rapid successive actions and keyboard, check no overlapping native sheets, no wrong draft reuse, stable calendar rows and viewport sizing.
- Return from settings/appearance via More and navigate from More repeatedly, observe native route pop and sheet transitions with Xcode console.
- Rapidly switch bottom tabs and period views, including Reduce Motion mode, without duplicate hidden indicator movement.
