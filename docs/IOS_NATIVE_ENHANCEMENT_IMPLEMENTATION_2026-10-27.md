# fitmacros Glass Lab — Native iOS enhancement implementation and acceptance gate

**Date:** 27 October 2026. **Repository:** `rkss25/fitmacros-glass-experience-lab`, Workflow A.
**Pinned source base:** `c2b4169f69944ec3a63bc0cd0a0696ed009c2027` / `6da917bcb99c34c27f0bc75bc8cce7a660dd7b6a`.
**User authorization:** Continue fully implementing React Native native-iOS quality corrections while the user is away from their Mac; do not wait for immediate device testing.
**Status:** SOURCE IMPLEMENTED CANDIDATE — exact GitHub commit, web-build status and native validation recorded separately at delivery. **No native runtime, camera, transcription, crash or visual PASS is implied.**

## Boundaries and non-regression

- `fitmacros-prod` remains strictly READ ONLY. Never alter production services, nutrition calculations, catalog entries, diary persistence rules, 37-nutrient known/null semantics, widget presets or the app's product identity.
- Other platforms (desktop web, mobile web, installed PWA and Android) retain approved architecture, glass fallback, press feedback, chart density, 95% Fixed Modals, route transitions and camera/voice behavior. All changed presentation is guarded behind `Platform.OS==='ios'` or isolated iOS platform module resolution.
- React Native + Expo remains the canonical framework. No SwiftUI rewrite, parallel iOS screen implementation, new backend, billable CI workflow, Vercel project or sandbox.
- The native Fixed Modal contract is **90%** of the usable viewport with content-independent geometry; keyboard and safe-area adaptation applies. The separate calendar remains 42 dates/six rows.
- Do not introduce separate rendered glass for each header action. Keep three independent accessible actions within **one genuine system glass capsule**. Solid green primary/check/plus buttons are not translucent glass.

## Extended source corrections

| Concern | Canonical source | Change | Real iPhone evidence still required |
| --- | --- | --- | --- |
| Native Fixed Modal interrupted by another modal | `src/ui/ModalPresentation.tsx` | iOS reports dismissal only via native `Modal.onDismiss`; other platforms retain earlier state-based reporting | Repeated entry/exit without stacking warnings, missing modal or black surface |
| Native Voice conflicts with Fixed Modal | `src/ui/LoggingModal.tsx`, `src/ui/VoiceRecorderModal.tsx` | Wait for sheet native dismissal, show voice, request recognition when voice modal is shown, dismiss voice before restoring sheet. Retain browser speech flow | First-use speech+mic permissions, cancel, restart, actual transcript and subsequent logging |
| Native camera black preview / no recoverable path | `src/ui/CameraCapture.tsx`, `src/ui/FullscreenCamera.tsx` | Live camera preview retains its mode lifecycle, supports a restart, restarts after app resume, reports mount errors, and offers separate iOS system-camera fallback via Expo ImagePicker; photo results are visible, barcode mode retains manual entry | Live pixels from real camera, Photo and Barcode, interrupted/resumed session, fallback preview, permission denial |
| Excessive native navigation and sheet motion | `src/ui/Shell.tsx`, `src/ui/ModalPresentation.tsx` | Keep 285ms moving selection; remove whole-native-nav/header glass stretching, shorten native sheet entry/exit to 215/175ms; native Reduce Motion disables indicator animation | Rapid 20+ tab changes, background/resume and reduced-motion system setting |
| Native glass and solid button optics | `src/ui/GlassSurface.tsx`, `src/ui/Shell.tsx`, `src/ui/HeaderChrome.tsx` | Un-tinted neutral native glass; one header capsule; native opaque green primary controls with restrained specular rim and subtle press illumination; honor Reduce Transparency and app color scheme in header blur | Light/dark physical-device visual comparison over varied surfaces; no double rings, fake card glass or merged segments |
| Widget Manager native crash risk | `src/ui/WidgetManager.tsx` | iOS avoids both FLIP and native `LayoutAnimation`; direct keyed reorder with a short moving-row highlight and functional state updates; non-iOS FLIP unchanged | **Still a device crash gate**, not a confirmed root cause — capture actual exception if reproduced after repeated rapid move taps |
| Inadequate mobile chart readability | `src/ui/MetricTile.tsx`, `src/ui/TrendChart.tsx` | iOS-only slightly taller Insights cards/charts and larger chart labels, units, footers and days | iPhone 320–430pt, light/dark, VoiceOver, Dynamic Type clipping and content fits |

## Verification matrix

1. **SOURCE** — GitHub ref/tree/diff/negative assertions; source-contract tests are not runtime/device tests.
2. **WEB BUILD** — existing Git-linked Vercel typecheck, lint and Expo export. READY is build evidence only. No unauthorized hosting/project creation.
3. **EXECUTED TESTS** — local `npm run test:app`, `npm run data:verify`, Playwright mobile/desktop plus test-negative cases remain NOT TESTED until actually run. Existing GitHub Actions remain disabled by design.
4. **NATIVE BUILD** — install new iOS dependency from the prior increment `expo-speech-recognition@57.0.0`, run `npm run ios:prepare` (which safely backs up before CocoaPods; never `prebuild --clean`), build and install a fresh signed Release via `docs/IOS_DEVICE_SETUP.md`; verify signed entitlement, microphone/speech/camera Info.plist keys.
5. **REAL DEVICE** — photo live preview and system fallback, barcode scanning and manual fallback, voice real transcription, 30+ widget Up/Down taps, repeated modal show/dismiss, native header actions, light/dark and selected indicator glide, 90% Fixed Modal height, access settings, reduced motion/transparency, app resume, backgrounding and native route parity.
6. **USER VISUAL ACCEPTANCE** — receive actual post-build iOS screenshots/video and explicit approval. No automated status or static assertion substitutes for this final gate.

## Open blockers: do not misrepresent these as resolved

- The reported Widget Manager crash has not been reproduced with an exception and stack. We have isolated plausible animation hazards, not proven its underlying trigger.
- Expo SDK 57's reported iOS camera black-preview issue `expo/expo#49760` is not automatically repaired by sheet staging; system-camera fallback provides an additional escape but needs physical hardware validation.
- App icon artwork is present in the native asset catalog but has not been visually validated; do not invent/rebrand icon art without user review.
- Real native Liquid Glass's visibility depends on OS support, appearance, device accessibility settings, underlying surfaces, and actual installed binary. Only user/device evidence can establish acceptable visual depth and responsiveness.
- Screen-by-screen native typography and focus/accessibility QA remain an acceptance gate even after source-level label adjustments.

## References

- Expo SDK 57 glass effect: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/
- React Navigation native stack: https://reactnavigation.org/docs/native-stack-navigator/
- React Native native Modal dismissal: https://reactnative.dev/docs/modal
- Expo SDK 57 ImagePicker: https://docs.expo.dev/versions/v57.0.0/sdk/imagepicker/
- Expo Camera iOS black-preview report: https://github.com/expo/expo/issues/49760
- Prior exact Lab recovery: [IOS_NATIVE_QUALITY_RECOVERY_2026-10-27.md](IOS_NATIVE_QUALITY_RECOVERY_2026-10-27.md)

## RC1 native appearance correction (27 October 2026)

**Finding:** iOS previously declared `UIUserInterfaceStyle=Light` while fitmacros also offered a `System` theme. Apple's documented behavior is that `Light` disables reacting to changes in system dark mode.

**Source change:** `ios.userInterfaceStyle=automatic` and `Info.plist=Automatic` now align with the native system preference. The shared AppearanceProvider calls `Appearance.setColorScheme(mode==='system'?'unspecified':mode)` on iOS after stored preferences hydrate. Web/PWA/Android continue using their existing style pathways; root `userInterfaceStyle=light` is unchanged.

**Evening iPhone acceptance:** After installing the latest signed Release, select Light, Dark, then System inside fitmacros; toggle iPhone Settings > Display & Brightness between appearances with System selected. Confirm cards, glass controls, native system dialogs, and status bar are coherent. Also verify Reduce Motion and Reduce Transparency behaviors. This is not verified until actually run.

## RC1 evening test order

1. From the real local Mac checkout, inspect `git status --short`. Do not overwrite any uncommitted local changes. Once reconciled, fast-forward to the latest Glass Lab `main`.
2. Follow `docs/IOS_DEVICE_SETUP.md`, including `npm_config_package_lock=false npm install`, `npm run expo:deps:check`, `npm run ios:prepare`, signed Release build, install and launch. Never run `prebuild --clean`.
3. Record the exact Git SHA of the locally built app. A web/Vercel deployment does not update an installed IPA.
4. First run: launch, close, reopen; background/foreground; rapid navigation across all four bottom tabs (20 changes); confirm no phantom/overlapping screens.
5. Widget Manager: reorder at least 30 times, reverse direction, add/remove widgets, exit/reopen and save; capture an Xcode Console exception if a crash occurs. Do not label as crash-free from source changes alone.
6. Camera: open Photo from Log Food, grant permissions, confirm live preview, capture, retake, swap Photo/Barcode, scan a real code, use manual barcode input; retry preview and system-camera fallback if black; reopen 10 times.
7. Voice: allow mic/speech permissions, speak a food, verify actual transcript, retry, cancel, continue to Review, and reopen; test denial/recovery separately.
8. Fixed Modals: verify 90% height on all main sheets, 42-cell calendar in different months, scrolling, keyboard behavior and dismiss/restore.
9. Native appearance: compare Light/Dark/System, glass capsule and bottom-nav selector, green solid actions, Reduced Motion/Transparency, chart label legibility, and scroll header concealment.
10. Capture one screen recording plus full error messages and Xcode Console details for failures. User visual approval remains separate; do not relabel an untested native gate as PASS.

## Native Liquid Glass gesture study — separate pilot, not RC1 live-route replacement

See [the isolated pilot implementation and acceptance ledger](IOS_LIQUID_GLASS_GESTURE_PILOT_2026-10-27.md). The live native bottom-navigation and metric-period selectors are **not migrated** by that source increment: their current implementation is deliberately frozen until the finger-tracked glass selector and long-hold previews are measured on the actual iPhone. The pilot is accessible under More → Pages on iOS only. Gesture Handler `~2.32.0` is required at the next native install; rebuild Pods, do not run clean prebuild. Web/PWA/Android typography, navigation, state, delay, glass fallback and layouts remain protected.

## Live native Liquid Glass interaction migration

The later user authorization expands the isolated pilot into live iOS native bottom navigation, metric period tabs, GlassControl compact icon hold labels, specialized header/Plus previews and native-only action timing. Refer to [the live native interaction ledger](IOS_LIQUID_GLASS_LIVE_INTEGRATION_2026-10-27.md). Source publication/build gates and on-device visual and functional acceptance remain separate. No web/PWA/Android interaction migration is authorized.
