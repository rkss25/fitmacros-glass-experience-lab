> **CURRENT REPOSITORY STATE (14 NOV 2026):** Supported iOS application source no longer includes the obsolete custom date-grid/wheel and detached-Plus import island; generic TypeScript companions are fail-closed guards. [Current cleanup register](REPOSITORY_CLEANUP_2026-11-14.md) and [current state](CURRENT_STATE.md) supersede older source-checkpoint SHA and fallback references below. Native calendar CocoaPods/Xcode and P1 header/modal ownership remain open.

> **14 NOV 2026 NATIVE ENGINEERING SOURCE CHECKPOINT:** Pin main at `02b57195d0a390eae92cf65fee3681f8df90912f` for this review. iOS-only `app.json` and missing calendar podspec are corrected at source; `ios:prepare` must prove CocoaPods linkage. Do not conflate CocoaPods syntax with Swift/Xcode compilation, or source inspection with iPhone UI. Shell, native toolbar, modals, GlassControl interaction ownership and device/a11y remain unresolved. Historical web/Android custom-control rules are not active. [Current classified issue register](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).

> **CURRENT 14 NOVEMBER 2026 USER DECISION — USE APPLE SYSTEM DEFAULTS:** No custom native glass styling, synthetic bouncy selectors, hand-filled blue date cells, custom month wheels, forced menu indicators, row highlights or iOS navigation animation timing. System DatePicker/MultiDatePicker, Button, Menu, List, Picker, NativeTabs and SegmentedControl own standard appearance/feedback. React Native/Expo + SwiftUI/UIKit hybrid, app data and product-specific cards remain. Older opposite claims in this document are **HISTORICAL/SUPERSEDED**. [Native reset, exact owners and open P1 modal/header/form gates](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md). No Xcode/device/user PASS implied.

# Native iOS-only execution contract — 14 November 2026

**Explicit current user decision.** The goal continues to be a React Native/Expo and native SwiftUI/UIKit hybrid with genuine Apple Liquid Glass. The web/Android/PWA fallback is suspended as a supported target and removed from runtime, platform configuration, navigation, segmented UI and active deployment/validation. Future reintroduction of other platforms requires an explicit new decision; do not implement web parity speculatively.

## One platform and source of design authority

- **Build/UX target:** iOS 27 with Xcode 27 and an actual device, using Expo SDK 58 with existing iOS build fixes. The app's React Native components, Expo Router, data/state, screens, charts and business logic remain essential to the iOS app.
- **Native presentation:** prefer SwiftUI/UIKit system controls and @expo/ui SwiftUI Host / NativeTabs / system-native menus/controls, as appropriate. Use authentic Liquid Glass rather than custom RN translucent simulations. Do not invent extra wrappers, different segment renderers or alternative modal/list implementations per screen.
- **Shared ownership:** native segmented selection uses one `SegmentedTabs` component that delegates to `NativePeriodTabs.ios.tsx` across BOTH metric details and Insights/Simulator. Apple's SwiftUI owns its selection and motion. The fallback sliding selector has been removed.
- **Bottom:** three ordinary native tabs Logs, Insights, Library; one trailing, untinted `prominent` Log trigger with a separate system surface on iOS 27. Full-page logging, no fifth inline content tab, no absolute Plus overlay.
- **Content:** Simulator remains under Insights. Logs now uses the standard compact DatePicker; native calendar flows use graphical DatePicker/MultiDatePicker; period navigation uses standard Apple Buttons. Apple's native system defines selected/today styling and interaction, not a custom lens or shell. Product-specific goal rings, calculations, charts and PDF export stay intact.
- **Accessibility:** iOS Reduce Transparency, Reduce Motion, VoiceOver, touch hitboxes, safe areas and contrast remain essential. Their iOS accessibility alternatives are **not** a web/Android fallback.

## Files and platform lifecycle

- Expo `platforms` explicitly lists only iOS; web/android config removed. `app/_layout.tsx` forbids non-iOS mounting. The generic `app/(main)/_layout.tsx` no longer provides a fallback navigator; the actual navigator is `app/(main)/_layout.ios.tsx`.
- Shared Shell's browser bottom capsule and desktop sidebar have been retired; the real iOS system tab bar owns navigation. Fallback-specific segmented implementation removed; the old browser/Android UI cannot render as a supported app.
- `npm run ios:bundle` replaces web export in the platform gate. `npm run ios:prepare` remains for existing native project; no blind prebuild, signing, entitlement or production repo changes.
- Vercel future web deployments are ignored through `vercel.json`. **Previously deployed URLs may remain accessible as frozen historical snapshots**; this does not mean web development is still active.
- Dormant platform-specific adapters, historical test files, transitive web dependencies and legacy documents may still exist in the repository for safe follow-on pruning and source provenance. Their mere existence does NOT authorize fallback maintenance or browser QA. Physically deleting every unused file in one speculative sweep is prohibited if it risks native import graphs or shared product functionality.

## QA and honest status

**Source architecture decision/implementation:** authoring only; source diff and static checks required.

**Native iOS JavaScript bundle:** `npm run ios:bundle` on a Node/Expo-capable runner, not web export. An export is not a SwiftUI/Xcode compile.

**Xcode/iPhone:** fresh SDK 58 native build, then inspect native bottom tab/Plus geometry, native segmented control parity, header menu, modal sheets, calendar/date lens, Logging page, Goals rings, dark/light/Reduce Transparency, keyboard, camera/voice, Simulator exports and stable taps. No app-wide visual PASS without device evidence.

**Historical:** The November 11 cross-platform shared-experience plan and November 13–14 five/four-tab/fallback decisions are superseded for the current iOS-only stage; preserve their details as historical evidence without treating them as current instructions.

## Integrated follow-on source checkpoint (14 November)

Read [native four-phase ownership and acceptance ledger](IOS_NATIVE_INTEGRATED_PHASES_2026-11-14.md). The iOS-specific DayCarousel and PeriodNavPill adapters replace custom RN presentation only on native iOS. Their source migration does not constitute Xcode/iPhone/VoiceOver/user acceptance; complex RN modal-shell exceptions are still explicitly classified for native review.
