> **SUPERSEDED / HISTORICAL:** Current authority is [Unified neutral five-tab Liquid Glass corrective](UNIFIED_NEUTRAL_GLASS_NAV_CORRECTIVE_2026-10-31.md). Do not restore the split UIKit bar, detached Plus, accent navigation, or 52pt modal actions.

# Native UIKit bottom chrome — same-row tabs + green Plus

Status: **source implementation delivered; Xcode build, native runtime, iPhone optics and acceptance NOT TESTED**
Date: 2026-10-31
Repository: `rkss25/fitmacros-glass-experience-lab`
Design authority: explicit correction to same-row horizontal layout, not the earlier floating-above FAB.

## Layout and ownership

At compact iOS width (strictly below 600 logical pt), after the local Expo module has been compiled and registered, the persistent `NavMotionProvider` renders a single native `FitmacrosBottomChromeView` which draws:
- Four original Lucide navigation images/labels inside a **real UIKit `UITabBar`**, width bounded to the leading side.
- A **separate 64pt UIKit `UIButton.Configuration.prominentGlass()`** with native green `baseBackgroundColor` tint and white system Plus, on the same y-coordinate to the right of the tab bar, across a 10pt horizontal gap.
- The UIKit view alone owns visual bottom navigation geometry and native selection/press appearance. It does not resize or subclass `UITabBarController`, manipulate private UIKit views, or add any fake/native-tab fifth action.

Expo Router `NativeTabs` still defines the four real routed destinations and owns content navigation. Its visual bar is **hidden only when `FitmacrosBottomChrome` is registered and the iOS width is compact**. `UITabBarDelegate` emits a selected index, bridged back to Expo Router `router.replace` for the corresponding original destination. This is a native UIKit tab view feeding Expo Router, **not the same UIKit tab view managed by react-native-screens**; selection-motion and route lifecycle equivalence must be proven on device, not assumed from source.

`NativeDetachedLogAction.ios.tsx` owns native view availability and platform/route/keyboard/modal gating. The existing `LoggingProvider.open()` callback opens the same Log Food UI and unmounts the entire bottom chrome. The UIKit view overrides point-inside to pass through empty space. `NativeDetachedLogAction.tsx` is still a no-op on other platforms.

The four native image sets under `ios/fitmacrosLab/Images.xcassets/FmTab*.imageset` reuse **exact original** 1x, 2x and 3x PNG Git blobs from `assets/nav`, with no visual redesign. Swift loads those images by asset-catalog name.

## Adaptive and safe fallbacks

- **Unrebuilt iOS binary:** `requireOptionalNativeModule('FitmacrosBottomChrome')` is absent, so `NativeTabs` stays visible and the previous safely separated above-bar Plus remains usable. Never hide a functioning navigation bar when the new native code is absent.
- **Wider iOS width (iPad and adaptive/orientation cases):** keep original full-width system `NativeTabs` and the existing detached Plus. The compact same-row override is intentionally unavailable until wide-screen native iPad UX is separately verified.
- **Other platforms:** web/PWA/Android still render the existing `Shell` bottom navigation and Plus, with no new imports/permissions/data flows.
- **Non-Log Food details, keyboard and Log Food open:** no same-row chrome is mounted. FixedModal, More, camera and other screen transitions remain intact.

## Native build instructions / validation

A new tracked local Expo module exists in `modules/fitmacros-bottom-chrome` with Expo auto-registration and a CocoaPods podspec; the tracked `ios/Podfile` already uses `use_expo_modules!`. A macOS/Xcode environment needs to run `pod install` against the updated workspace and rebuild the iOS application, not just refresh JS; verify the module appears in `ios/Podfile.lock` and generated Expo module provider. Never hand-edit `Podfile.lock`, `Pods`, project build phases or generated Expo providers.

Before user acceptance, verify: exact four original icon identities and labels, selected tab tint/settling, 10pt visual gap, 64pt green true-glass Plus, same horizontal center, safe-area bottom inset, no overlap of Simulator, 30 route transitions, repeated tap/hold suppression, Log Food modal open/close, keyboard, screen rotation and iPad fallback, light/dark/Reduce Motion/Reduce Transparency, VoiceOver and UITabBar labels, 20-cycle navigation soak, zero touched-scope accessibility/console issues. Browser/PWA/Android parity should be verified independently. All of those gates remain **NOT TESTED** without a built device.

The source/validator checks ensure the old five-tab route is absent and the true-native new module replaces only the compact visual tab bar. Do not describe this as a fully tested native replacement until an actual iPhone build proves it.

## Previous state superseded

`docs/IOS_DETACHED_PLUS_MODAL_ALIGNMENT_2026-10-31.md` captures the earlier above-bar interpretation and remains historical. The user explicitly corrected the placement. Current screenshot-based modal 52pt X/Check alignment is preserved separately and not altered by this implementation.
