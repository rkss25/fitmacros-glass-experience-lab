# fitmacros Glass Lab — Phase 5: one-time native iOS acceptance package

**Date:** 27 October 2026  
**Repository:** `rkss25/fitmacros-glass-experience-lab`; **workflow:** A (GitHub Direct).  
**Last inspected source parent:** `7449cce4b4756c99f80bf2052f6b745dcfc423ee`.  
**Status:** Phase 5 SOURCE/QA PREPARATION. The native build, simulator, real-device testing, cross-platform runtime tests and user visual approval are **NOT TESTED / PENDING**. The user has chosen one consolidated verification campaign after returning home.

## Four preceding, independently guarded implementation commits

| Phase | Commit | Scope | Current evidence |
|---|---|---|---|
| 0 | prior independent baseline; downloadable Phase 0 validation kit | Mac/iPhone collection scripts, historical exception and reproducible test plan | GitHub baseline only; physical gate open |
| 1 | `291d7f7c7fe324f8185b567717c4b3c15bd78d2f` | preserve native FixedModal dismissal; More navigation sequencing; remove hidden legacy selector animations | SOURCE only |
| 2 | `57561e06aa8e575a37d72d401bf2eb20710fbf4f` | native scrub tap/pan arbitration; transparent-material fallback; restrained popup motion | SOURCE only |
| 3 | `76f52f90f0205e10b2a123ac5ba1ef7921eb61e5` | iOS camera duplicate request guards, native speech permission retry cancellation, repeated Widget Manager feedback | SOURCE only |
| 4 | `7449cce4b4756c99f80bf2052f6b745dcfc423ee` | bounded iOS scroll/header work; selector hints and compact label fitting | SOURCE only |
| 5 | this delivery; verify actual published SHA before building | no native release spring under Reduce Motion; unified final validation gate | SOURCE only until device QA |

**Phase 5 source correction:** When Reduce Motion is on, the iOS bottom/period selector still allows finger tracking but now snaps directly at release instead of running a spring. It retains native glass only during motion when available and allowed, and makes no change to non-iOS selector components. Do not treat this as a proven rendering fix until on-device verification.

## Hard constraints before the one-time Mac run

- `fitmacros-prod` and production Firebase, auth, subscriptions, customer data, nutrition rules and app-store settings remain untouched.
- Desktop web, mobile browser, PWA and Android preserve their existing navigation, appearance and interaction timing, 95% FixedModals, persistent data and non-native fallbacks. Only explicitly guarded native-iOS source is corrected by the Phase 5 app change.
- Keep native iOS FixedModal at the **approved 90%** of usable height; the Copy/Move calendar remains **42 days/six rows**. Do not replace one modal type with another or add a fourth type.
- Do not run `expo prebuild --clean`, force reset your local checkout, create paid GitHub Actions workflows or an unrequested EAS build.
- Prefer a **signed Release build** to verify the real installed app can start without Metro. Development/Debug is a separate tool, not a substitute.
- Phase 0 scripts are read-only; the repo's `docs/IOS_DEVICE_SETUP.md` controls actual native install. Never reuse an older device identifier without checking.

## Single verification session — source, binary, iPhone, regressions

1. **Source lineage.** On the Mac, inspect `git status --short`, then `git rev-parse HEAD`; preserve all uncommitted work before reconciling and `git pull --ff-only origin main`. Record the final `main` SHA. If the SHA isn't the expected final release, do not claim results belong to it.
2. **Executable checks.** Run `npm run agents:verify`, `npm run workflow:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run data:verify`, `npm run expo:deps:check`. Record each true process exit code and any warnings. A static GitHub source assertion is not an executed test.
3. **Native preparation.** Follow `docs/IOS_DEVICE_SETUP.md`, including `npm run ios:prepare`. Build a fresh signed Release against the actual phone, validate bundle `app.fitmacros.lab`, embedded Hermes JS and signature. Record Xcode, iOS, macOS, dependency and bundle versions. Stop any paused older Xcode process before launch.
4. **Cold launch and lifecycle.** Launch, fully terminate and reopen five times; background/resume, lock/unlock and app-switch several times. Capture any `RCTFatalException`, UIKit sheet warnings, blank screen or stale process with full Xcode Console logs.
5. **Bottom and period selectors.** Tap across all four destinations 30 times and Weekly/Monthly/Yearly 20 times; drag slowly, quickly, reverse in mid-drag, cancel vertically and cross boundaries. Exactly one route/period commit on release; no fake-glass flicker, rollback competing with a tap, duplicate activation or animated screen fade. Hold small glass controls: show action hints, no trigger on releasing a hold.
6. **Reduce Motion / Transparency.** Toggle each in iPhone Accessibility settings. Reduce Motion: selector release must be immediate with no spring and popups must be restrained; Reduce Transparency: system glass must yield readable fallback. Restore each setting between comparisons.
7. **Native modal lifecycle.** Open and close Widget Manager, Goals, Edit Food, Copy/Move, More, settings return, nested FloatingModal menus and destructive confirmation. Repeat rapid close/reopen 20 times. Check there is no phantom modal, double rim, two sheets stacked, first-frame content jumping or wrong draft reuse. Try typing with the keyboard open and dismissed.
8. **Fixed geometry/calendar.** Check nominal 90% native sheet sizing across different month lengths, before/after keyboard, and portrait safe area. Verify all Copy/Move months have exactly six calendar rows/42 cells. The 95% web/Android value is not an iOS regression.
9. **Widget Manager crash.** At least 30 native Up/Down moves, including repeat moves of the same item, alternating directions, adding/removing and saving/reopening. If the app crashes, capture exact JS/native exception and last actions; do not assert a source-only workaround proved the root cause.
10. **Camera and barcode.** Permit/deny camera, launch Photo 10 times, check genuine live camera preview, capture, retake, change modes, background/resume, Gallery and system-camera fallback. Scan a real barcode, manual fallback and repeated mode switches. For black preview, save logs with device/OS/build and time.
11. **Speech.** Permit/deny mic and speech recognition, transcribe actual spoken food, retry 20 times rapidly, cancel during permission flow and after recognition begins, review result, background/resume. Watch for old events leaking into new sessions.
12. **Material/typography.** Light first, then Dark and System with iOS theme changes. Compare native header glass, selector material during movement, plus/X/Back controls, popups, text contrast, safe areas, Dynamic Type large, VoiceOver reading order and selected states. Prioritize light background optical quality without darkening non-glass cards.
13. **Animation and resource load.** Capture at least one full-resolution **normal-speed** iPhone screen recording including transitions, tab moves, menus, scrolling, camera return and modal close. Use Xcode Instruments Animation Hitches if available; report measured evidence, never estimated FPS.
14. **Protected platforms.** Run web desktop/mobile, installed PWA and Android checks when locally available. Verify major tabs, modal sizing, menus, logging/nutrition persistence and chart interactions are unchanged. Record unrun platforms as **NOT TESTED**.
15. **Accept/reject.** Classify each scenario PASS, FAIL, BLOCKED or NOT TESTED. Each FAIL needs SHA, phone/iOS version, steps, screenshot/recording, exact console message and likely owner. Only an explicit user review can approve final native optics and UX.

## Known explicit blockers until that session

- Historic reported **Widget Manager crash**, **blank live camera preview**, voice/speech failures and one React Native fatal exception are not established resolved by source edits.
- Current iOS Liquid Glass, gestures, light-mode appearance, simulator/build compatibility, performance and accessibility are **not verified** by a real device here.
- The final source SHA is **not** a signed installable binary. A GitHub commit or Vercel web export does not install it on an iPhone.
- The one-time verification is a user preference for batching tests, not a request to conceal observed failures. If the consolidated run fails, preserve failures as open corrective work.

## Required final evidence bundle

Include the exact Git SHA, local git status, npm test outputs, SDK/pod/Xcode version matrix, signed bundle inspection, iPhone/iOS details, at least one normal-speed recording, failures with crash stacks and a completed PASS/FAIL/NOT TESTED matrix. Reference the existing downloadable `FITMACROS_IOS_PHASE0_VALIDATION_KIT_2026-10-27.zip` for Mac collection scripts and the established test matrix; its old `c7e883...` source checkpoint is **historical** and must be replaced by the latest published `main` in any evidence collected now.

## References

- Expo SDK 57 GlassEffect: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/
- React Native Gesture Handler pan state: https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pan-gesture/
- React Native Reanimated: https://docs.swmansion.com/react-native-reanimated/docs/guides/performance/
- Repo native setup: `docs/IOS_DEVICE_SETUP.md`
- Independent native audit: downloadable `FITMACROS_NATIVE_IOS_INDEPENDENT_AUDIT_2026-10-27.md`

**Completion definition:** Phase 5 code/checklist may be published before the user is home. The **native acceptance gate remains OPEN** until the entire installed-device and cross-platform evidence is gathered and reviewed; there is no claim of QA success.
