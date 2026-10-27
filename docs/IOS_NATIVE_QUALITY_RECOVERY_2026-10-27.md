# fitmacros Glass Lab — Native iOS quality recovery (27 October 2026)

**Implementation source base:** `dbc94b50937bd0098bcee3825c4ef7f374960eb6` (tree `5cee50c6f821b89f96a595fee0bb9f56a807cd90`).
**Scope:** real iOS React Native presentation and integrations; Workflow A only; `fitmacros-prod` READ-ONLY.
**Acceptance:** this is an **unverified corrective source candidate**. The existing physical-device recording is a **FAIL**, not a passing baseline. Executable app tests, browser tests, an installed new native build, actual camera/voice operation, and user visual approval are separate gates and are not established by this source commit.

## Native failure → canonical owner → corrective source → physical-device gate

| Incident | Canonical owner | Scoped correction | iPhone verification |
|---|---|---|---|
| Dramatic, overlapping native page transitions | `app/_layout.tsx`, `src/ui/Shell.tsx` | Native tabs swap immediately (no whole-page fade), detail pushes use 220ms simple push; existing 285ms bottom selection glide retained | 20 fast Logs/Insights/Library/Simulator changes, transitions with scroll/date state, no ghost layers |
| Three glass bubbles merge inside header pill | `src/ui/Shell.tsx` | One native `GlassView` capsule containing three separate accessible touch controls, no `GlassContainer` merger | Share, Notifications, Settings individually tappable; one continuous pill in light/dark |
| Native light-glass looks opaque or white | `src/ui/GlassSurface.tsx` | Stop injecting white tint into neutral native glass; keep accent tint and native Reduce Transparency behavior | Genuine system optics against varied background content and both themes |
| Glass actions feel artificially delayed | `src/ui/usePressPop.ts` | Remove 155ms synthetic action hold only when native Liquid Glass is available | Immediate responsive Close/Back/Plus/Share and repeated taps |
| Native Fixed Modals occupy too much screen | `src/ui/ModalPresentation.tsx` | 90% usable viewport height on iOS; preserve web/PWA/Android 95% baseline | Single size across months, six-row calendar, keyboard, landscape/safe-area layouts |
| Widget Manager Up/Down reported crash | `src/ui/WidgetManager.tsx` | Native iOS row relocation now uses direct keyed React layout updates and a brief moving-row highlight (no `LayoutAnimation` or FLIP transforms); non-iOS FLIP remains unchanged | **NOT VERIFIED:** reproduce 30+ Up/Down operations and reversals; capture exact native crash message/stack; no claims of root-cause proof |
| Native camera blank/not rendering | `src/ui/LoggingModal.tsx`, `src/ui/FullscreenCamera.tsx`, `src/ui/CameraCapture.tsx` | Wait for fixed-sheet dismissal before fullscreen camera, restore sheet after native camera dismissal, keep camera mounted while changing Photo/Barcode mode, expose mount error and retry | **NOT VERIFIED:** permissions, camera-ready, visible pixels, photo capture, barcode scan, mode changes, 10 reopen cycles |
| iOS Voice explicitly refused | `src/ui/LoggingModal.tsx`, `src/ui/NativeSpeech.ios.ts`, `package.json`, `app.json`, `ios/fitmacrosLab/Info.plist` | SDK-57-aligned `expo-speech-recognition@57.0.0` iOS adapter, iOS mic/speech permissions; browser Web Speech retained unchanged | **NOT BUILT:** local install, Pods, signed build and speech permission/recognition/retry/close tests needed |

## Protected cross-platform baseline

Web, mobile web, installed PWA, Android: keep existing root fade/detail navigation, native-ineligible glass fallback and rim, 95% Fixed Modals, browser speech recognition, camera open/close animations and widget FLIP reordering. Do not change nutrition rules, 37-nutrient known/null provenance, calendar cells, diary persistence, selectors or widget defaults. Native code follows the same product data model; only presentation/integration has iOS differences. Avoid unrequested SwiftUI/second UI architecture.

## Native testing and build instructions

This repo tracks an iOS Xcode project; protect native signing and scene support. **Never run `prebuild --clean`.** From the user's existing local Git checkout, after explicitly choosing to perform a native validation:

1. Fetch the new repository head, install `expo-speech-recognition@57.0.0` through `npm install` and verify installed Expo SDK 57 / React Native 0.86 dependency pairing.
2. Run `npm run ios:prepare` (backups + pod installation + original signing repairs), then build and install via the existing `docs/IOS_DEVICE_SETUP.md` Xcode instructions. `ios:prepare` must retain all existing signing/scene changes.
3. Inspect built `Info.plist` for `NSCameraUsageDescription`, `NSMicrophoneUsageDescription`, and `NSSpeechRecognitionUsageDescription`; verify the system actually prompts for access. Test denied/restricted/offline cases without false-success messaging.
4. Run `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run data:verify`, `npm run build:web` when a suitable environment is available, then scoped Playwright mobile/desktop and physical iOS functional/visual QA.
5. Capture an Xcode Console / native crash log with **exact Widget Manager Up/Down exception and call stack** if the crash persists. The candidate change is a mitigation, not a confirmed diagnosis.
6. For the camera: distinguish permission denial, a reported `onMountError`, a ready but black preview, and a modal-presentation failure. Expo SDK 57 has a reported open physical-device black-preview issue `expo/expo#49760`; the external report does not prove this app shares the same cause. Capture actual evidence before SDK/dependency changes.
7. Independently compare all protected platforms after publication. Source patterns cannot establish runtime parity.

**Release gates:**
- Source diff / static guard: candidate validation only.
- Node/TypeScript/browser: NOT TESTED unless independently executed.
- Xcode compiled/installed: NOT TESTED for this candidate.
- Native iOS crash, camera, speech and glass acceptance: OPEN.
- Vercel READY, if any: deployment only.
- User visual approval: PENDING.

## Primary technical references

- Expo SDK 57 `expo-glass-effect`: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/
- React Navigation native stack `none`, `simple_push`, `animationDuration`: https://reactnavigation.org/docs/native-stack-navigator/
- Expo SDK 57 native speech library: https://github.com/jamsch/expo-speech-recognition
- Open camera black-preview report: https://github.com/expo/expo/issues/49760

## Continued native quality enhancement — 27 October 2026

A subsequent **iOS-only source implementation** expands this recovery. Its dedicated implementation and acceptance ledger is [IOS_NATIVE_ENHANCEMENT_IMPLEMENTATION_2026-10-27.md](IOS_NATIVE_ENHANCEMENT_IMPLEMENTATION_2026-10-27.md).

Additional scope: use real UIKit `Modal.onDismiss` for native sheet handoffs; sequential native voice modal presentation and start-on-show; independent Expo ImagePicker system-camera photo fallback, preview retry, app-resume recovery and visible camera notices; native opaque solid-accent controls rather than transparent green glass; Reduce Transparency/Reduce Motion handling; remove native stretching of entire navigation/header glass surfaces; improve iOS-only widget/chart text sizing and action speed. **Never apply these changes to web/PWA/Android by accident.**

This is **source-only and is not an iPhone PASS**. In particular, system-camera fallback does not prove live Expo Camera preview is fixed; direct widget reorder does not independently prove the historical crash cause; camera, microphone, voice, Swift system presentation, accessibility settings and native iOS glass must all be tested on the actual signed device build.
