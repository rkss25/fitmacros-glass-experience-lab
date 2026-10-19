# Adaptive platform acceptance (not interchangeable)

| Platform | Expected experience | Evidence |
| --- | --- | --- |
| Phone web (~402×874) | Safe-area bottom nav, legible diary rows, full-height sheets, keyboard+camera/voice flows, no x-overflow | Browser rendering + 22+ interaction checks in isolated Chromium harness; ordinary URL navigation blocked by environment |
| Desktop web 1440px+ | Sidebar navigation, balanced diary/contextual rail, wide search, no mobile card stretching | Isolated Chromium screenshot checked; real deployed interactive smoke pending |
| Tablet & Android browser | Responsive content reflow, native Back/keyboard/scroll, camera permissions | Source CSS; actual touch/viewport/device evidence pending |
| Installed iOS PWA | Standalone launch, manifest, safe areas, offline cache/update and back | Manifest/SW built, real iPhone install not tested |
| Installed Android PWA | Standalone launch, offline/update and hardware back | Manifest/SW built, real device install not tested |
| Native iOS | Capacitor-generated WKWebView shell + tested camera/mic permissions and touch/focus | Config and Mac build guidance only. No Xcode project/binary/device evidence |
| Native Android | Capacitor-generated Android shell + lifecycle/permissions/back | Config and build guidance only. No Gradle project/APK/device evidence |

**Do not describe source scaffolding as native completion.** Runtime UI here uses a single adaptive web codebase. Actual iOS/Android installed app testing is a release blocker, not a passed gate.
