# fitmacros Lab — Interaction, CI reliability and native installation candidate
**Date:** 22 October 2026. **Authority:** user-accepted two-modal architecture, native iOS-first material/motion contract, strict Workflow A direct main.

## What is being delivered
- `src/ui/interactionMotion.ts` canonical pressed-state feedback and timing tokens; shared Button/Chip/GlassControl and diary/metric/date/nav controls. The pre-existing 285 ms navigation-indicator glide and date/data authority stay untouched.
- `src/ui/usePressPop.ts` immediate press-in with spring release and Reduce Motion guard, not a decorative overshoot. Metric open and logging action are no longer postponed by arbitrary timers.
- `src/ui/ModalPresentation.tsx` FloatingModal outside/back/drag dismissal fades and translates before invoking its close callback; fixed and nested modal classes remain unchanged.
- `tests/browser/support/fixtures.ts` pins the QA clock on 22 October 2026 at 12:00 UTC (16:00 Dubai) and navigates the correct mobile or desktop real controls. Browser fixture is NEVER applied to real user sessions.
- Repair browser assumptions: semantic left/right Entries dividers, normalized zero-size shadow, exact navigation/chart selectors, distinct serving editor vs Fixed Check, and current seeded Egg deletion date.
- EAS preview requests Android APK. GitHub Actions Android native APK workflow is independently evidence-gated; an APK artifact only exists when its real run signs and uploads a binary. iOS native requires authenticated EAS project, Apple provisioning, and device registration.

## Baseline failed validation
GitHub Actions run 39807364728 on 7a0f7fc had 45 passed / 22 failed / 13 skipped (80 browser test outcomes). Source gates passed separately. Its failures were primarily obsolete desktop/mobile assumptions, CSS serialization, duplicate locators and date-sensitive demo fixtures. Do not treat prior CI as PASS. New final-commit Actions and actual browser/native results MUST determine final status.

## Manual release requirements
- Native iPhone: run authenticated `npx eas-cli@latest login`, `npx eas-cli@latest init`, `npx eas-cli@latest device:create` and `npx eas-cli@latest build --platform ios --profile preview` for the Lab bundle `app.fitmacros.lab`. Do not invent a project ID, credentials, IPA, or install URL.
- Native Android: use matching-SHA successful `Lab standalone Android APK` GitHub Action artifact and install directly; alternatively `npx eas-cli@latest build --platform android --profile preview` after authenticated project linkage.
- Validate actual install, cold start, local persistence, logging, diary/Insights, Floating/Fixed and nested modal dismissal, anchored menus, week/period transitions, camera/photo/barcode permissions, safe areas, Reduce Motion/Transparency, VoiceOver/TalkBack and repeated taps.
- User visual and device QA acceptance pending. Vercel READY is web-only and never native evidence.

## QA invariants / future agents
Compare failing Playwright expectations to canonical current UI ownership before touching app source. Differentiate DESKTOP sidebar and MOBILE capsule. Anchor historical samples using a fixed app-visible test clock and configured locale/timezone; never blindly assert today's data is yesterday's. Use accessible scoped locator/test IDs; never silence real failures or globally skip browsers. When CSS serializes an invisible 0px transparent shadow, verify equivalent absence instead of assuming 'none'. Keep functional assertions for food CRUD, widget persistence, and native permissions. Update this status with new SHA and **actual** PASS/FAIL/NOT TESTED evidence.

## Browser QA corrective evidence — 22 October 2026
After the first release, the validated source gates completed successfully, but browser QA reported **63 passed / 4 failed / 15 skipped**. Both viewport failures for opening Nutrient Totals after dismissing a floating chart, and the mobile week-swipe selection assertion, traced to the initial QA-only use of `page.clock.setFixedTime`. Frozen `Date.now()` can prevent React Native Animated timing from completing even though browser timers fire. Replace with `page.clock.install({time})`, which anchors the test's demo calendar day while permitting wall/animation time to advance. See https://playwright.dev/docs/clock (the **Consistent time and timers** section). This change affects browser fixtures only; production date authority and modal behavior remain unchanged. The final CSS blur-tint assertion now verifies the real progressive gradient and transparent endpoint rather than the optional spelling `to bottom` in computed styles. **Do not infer a PASS from this explanation; verify the actual next matching-commit browser run.**
