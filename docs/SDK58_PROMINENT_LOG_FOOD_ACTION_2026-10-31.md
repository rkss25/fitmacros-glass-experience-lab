# Historical SDK 58 Prominent Log Food Action — superseded

> **Superseded 31 October 2026 by real iPhone screenshots and user approval.** This five-tab implementation was rejected. The current design has four `NativeTabs` destinations plus one separately floating 64pt native green `glassProminent` button, and alignment-safe 52pt modal controls on iOS. Do not restore a disabled prominent fifth tab, `log-food-action` route, or raster Plus. See `docs/IOS_DETACHED_PLUS_MODAL_ALIGNMENT_2026-10-31.md` for the current implementation and validation gates. The rest of this file is historical audit evidence.
Date: 2026-10-31
Repository: rkss25/fitmacros-glass-experience-lab
Workflow: A (one pinned source tree, detached candidate, guarded non-force main update)

## User-approved issue and root cause
The fifth floating **glass BAR** in user screenshots is **not** a sizing bug: Expo Router SDK 57 `NativeTabs.BottomAccessory` renders a separate full-width accessory surface **above** the non-minimized UIKit tab bar. Setting `minimizeBehavior="never"` makes that regular placement permanent. A workaround such as reducing the accessory's height, an overlaid React Native button, or replacing the system tab bar would break the accepted geometry or the user-approved original system-native Liquid Glass optical transition.

## Canonical implemented architecture
1. `app/(main)/_layout.ios.tsx` uses Expo Router SDK 58's stable `expo-router/native-tabs`, preserving four selectable native destinations, exact order, original 24pt Lucide template icons, labels, selected tint and `minimizeBehavior="never"`. Apple UIKit still owns navigation glass, selection, animation and natural settling; no JS glass selector or Reanimated lens is mounted.
2. The former `NativeTabs.BottomAccessory` and `LogFoodAccessory` are **removed**. A **single prominent, disabled native action tab** `log-food-action` is placed after the four destinations on the **same bottom row**, with a single original-color native icon asset: a plain white Plus on green (#16A34A) circular fill, with 60pt 1×/2×/3× image-density assets, and a visually hidden `Log food` label. The prominent glass control stays UIKit-owned; the fill comes from icon artwork rather than an unsupported glass tint. iOS 27's system `prominent` surface renders its independent optical glass; there is no secondary accessory container. `disabled` prevents native route selection. SDK 58 `listeners.tabPress` receives `event.data.isPrevented` when the nonselectable item is pressed; only then it calls `useLogging().open()`, so it opens the **existing** Log Food modal without selecting a fifth page, changing the current tab, writing domain data or generating a new logging flow. `app/(main)/log-food-action.tsx` is a safety-only redirect for programmatic navigation.
3. Web/mobile web/PWA/Android still use `app/(main)/_layout.tsx` + the existing `Shell` bottom bar and standalone `LiquidPlusAction`. All former shared modal Check/X geometry, native metric Weekly/Monthly/Yearly segmented selector, header treatments, widget controls, charts, camera/voice, and food logging logic are untouched.
4. This **requires native SDK 58**: official Expo bundled versions for React 19.3/RN 0.88.1, Reanimated 4.7.1/Worklets 0.13.0, RNGH 3.3, react-native-screens 4.30.1, and matched expo modules; `expo-speech-recognition` moves from SDK 57 to 58.0.1. No lockfile exists at repo root; the tracked `ios/Podfile.lock` contains **old SDK 57 pods and must be regenerated during local CocoaPods installation**, NOT used as proof of native validation. TypeScript preserves RN legacy deep-import resolution during this focused SDK migration to prevent broad unrelated API refactoring.
5. Xcode 27 build from the tracked `ios/` project: add `SceneDelegate.swift` as an actual app target source and use the `$(PRODUCT_MODULE_NAME).SceneDelegate` manifest class. The Expo AppDelegate already conforms to ExpoReactNativeFactoryProvider. Remove the SDK57-only `enableSceneSupport` setting (SDK58 warns it is a no-op). Preserve all signing, custom shell scripts, Pods/Podfile, signing team and iOS asset config.

## Verification truth
- GitHub Workflow A: exact source/negative UI contract and scene+SDK dependency checks against complete detached candidate, compare one-commit diff with pinned main, guard compare-and-swap non-force push.
- Vercel: independently verify TypeScript, zero-warning ESLint, Expo web export and READY for **exact** published SHA; GitHub Actions intentionally disabled.
- Native iOS **NOT TESTED until user's Xcode 27 build and physical iPhone**: native SDK58 Pods, launching under UIScene, prominent tab visibility/tint, native `disabled` press event delivery, Log Food opening once, no selection, 4-tab pill selection/settling, period selector, Plus touch and long hold, app background/resume, VoiceOver, light/dark mode and long navigation soak. On iOS older than 27 the prominent tab may not separate as intended; the user's reported device is iOS 27.
- Android/web/PWA source parity preserved, rendered/browser QA **NOT TESTED**. Full app tests and native compiled device test need local executable evidence. Do not call them PASSED based on Vercel.

## Device build after replacing the connected repo
From the **actual Glass Lab repository root on Mac with Xcode 27 and CocoaPods**, in the established project (do not touch `fitmacros-prod`):

```sh
npm install
npx expo install --check
npm run ios:prepare
npx expo run:ios --device
```

`ios:prepare` runs CocoaPods and native project mods after safely backing up the tracked `ios/` source. An SDK major upgrade updates `ios/Podfile.lock` locally; do not use the old tracked lockfile unchanged. If CocoaPods reports incompatibility or the app crashes, capture the **first real Xcode error/backtrace** and supply it; do not silently run destructive `prebuild --clean` against this hand-managed native project or remove user features.

## Rejection prevention
Never revive the former `BottomAccessory` for Log Food, wrap the bar in a second custom glass container, recreate a JS moving lens, use a selectable fifth destination, duplicate a modal logging implementation, or replace the 4 original Lucide tabs. Future iOS improvements must preserve the exact system optics and the same one-row action treatment. User aesthetic acceptance is separate from source/build status.

## 31 October — User-verified one-row native layout, Plus visual refinement
The user confirmed the system-native prominent Plus sits next to the four tabs with no extra accessory row. Only its icon changes: `sf="plus.circle.fill"` becomes one original-color white Plus over the green `#16A34A` circular artwork in `assets/nav/plus-accent.png` (60×60 1×, 120×120 2×, 180×180 3×). UIKit still owns the separate native glass control and its transitions. Public Expo SDK58 does not expose a supported background tint for prominent glass; the green is supplied by the image, not by a new overlay or a fabricated native API. Native scale, color and tap/hold acceptance remain subject to user iPhone verification.
