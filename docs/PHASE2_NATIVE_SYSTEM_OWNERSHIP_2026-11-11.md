# Phase 2 native system ownership — source implementation checkpoint 1

**Repository:** `rkss25/fitmacros-glass-experience-lab`; **base:** `8386e9bde6a955af5a0a05ad1297ec45688c0771`. **User authorization:** Phase 2 approved following Phase 1 inventory on 11 November 2026. **Workflow:** A; no production changes, branches, pull requests, Actions or new dependencies.

## Purpose and completed source work

This is a **narrow, source-level first increment** of Phase 2, not completion of native iPhone QA or all subsequent migrations.

- `src/ui/PageHeader.tsx`: secondary-page **create (+)** now uses the existing `SystemGlassAction` adapter. iOS with supported native glass uses `NativeLiquidButton.ios.tsx` and SwiftUI `Button`, including system feedback and the existing 44-point hit area. Other platforms retain `GlassControl` through the adapter. The Back button remains `GlassControl` pending preservation of its existing hold-preview behavior and native navigation review.
- `src/ui/ModalPresentation.tsx`: **dirty-dismiss confirmation** on iOS now uses React Native's system `Alert.alert` with native cancel/destructive actions and an effect-driven one-alert presentation guard; non-iOS retains the existing inline confirmation. The outer sheet, X/Check/Share/Erase coordinates, drag threshold, safe-area coverage, keyboard behavior and original-header visibility remain untouched.
- No new visual contract tests; no changes to navigation routes, nutrition/domain/persistence, camera/speech, dependency versions, native module binaries or fallback glass. The obsolete fallback optics remain for Phase 4, not reapproved.

## Exact installed capability / integration assessment (Phase 2A)

| Capability | Current source | Ownership verdict and constraint |
| --- | --- | --- |
| iOS 5-position navigation | `app/(main)/_layout.ios.tsx` | `expo-router/native-tabs` already owns genuine system tabs; preserve routes Logs / Insights / + / Outlook / Library; device tap and launch still pending |
| Header actions | `NativeAdaptiveHeader.ios.tsx`, `Shell.tsx` | SwiftUI `Host`, `Button`, `Menu` and genuine `glassEffect` already used. Keep native implementation; `app/_layout.tsx` has `Stack headerShown:false`, so SwiftUI `Toolbar` requires navigation architecture evaluation rather than a drop-in |
| Meal context | `NativeMealActionMenu.ios.tsx`, `NativeActionMenu.tsx`, `MealSection.tsx` | Current community `MenuView` is system-backed, including long-press mode. A SwiftUI `ContextMenu` alternative is documented but its RN trigger and scroll gesture lifecycle are not proved; do not replace until on-device trial |
| Value selection | `NativeValueMenu.ios.tsx` | SwiftUI `Menu` with native `Toggle` state already implemented; preserve single/multiple selection, dismissed state, labels |
| Calendar | `DateCalendar.ios.tsx`, `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift` | `DatePicker` graphical and native `MultiDatePicker` bridge exist; new binary linkage and initial-month/time-zone semantics still require Xcode/device proof. Existing older-binary path preserved |
| Secondary page + action | `PageHeader.tsx`, `SystemGlassAction.tsx` | Pilot native SwiftUI create button; preserve Back hold-preview and sticky custom RN title until native stack/navigation integration is proven |
| Settings/Library grouped lists | `SharedList.tsx`, `MoreSheetContent.tsx`, `app/settings-hub.tsx`, `app/(main)/library.tsx` | SwiftUI `List`/`Form`/`Section` supported by SDK 58 documentation; current pages place lists inside `Shell` React Native `ScrollView`. A naive embedded SwiftUI List would create nested scrolling/height/gesture conflict. Full route/presenter pilot must be device-tested before replacing active rows |
| MoreSheet | `MoreSheet.ios.tsx` | Existing native `BottomSheet` + RN content, but **not active Settings route** in pinned source; do not spend Phase 2 time rewriting inactive presentation |
| Task FixedModal/FloatingModal | `ModalPresentation.tsx` | RN geometry deliberately retained for stable 44-point X/Check, measured header clearance, calendar and multi-step copy/move/dirty state; native sheet/Popover could alter behavior. Narrow exception pending actual device feasibility, not blanket permission for custom glass |
| Native segmented period | `NativePeriodTabs.ios.tsx` | System segmented-control owner already present; preserve semantics; device verification pending |

**SDK pin, not changed:** package requests Expo `~58.0.21`, `@expo/ui ~58.0.25`, `expo-router ~58.0.28` and RN `0.88.1`; `ios/Podfile.lock` shows ExpoUI `58.0.25`. SDK 58 docs expose `List`, `ContextMenu`, `Toolbar`, `BottomSheet`, native `Menu`, `DatePicker` and `ConfirmationDialog`; docs describe APIs, **not proven linked binary and embedding behavior**.

Reference docs (SDK 58-specific):
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/list/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/toolbar/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/contextmenu/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/bottomsheet/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/menu/

## Remaining Phase 2 scope and required evidence

1. Build the current source on actual Xcode 26 / iOS 26-compatible device and verify new native create action, existing five tabs and no regression in header gestures or return route.
2. Test dirty-dismiss native alert **within a presented RN `Modal`**: first deliberate tap, rapid taps, cancel, discard, unchanged draft, and dismissal/keyboard state. Do not claim it works from source inspection alone.
3. Decide whether a genuinely native toolbar can own header content without sacrificing the custom sticky title, route registration, 1–4 actions and safe-area alignment. No wholesale rewrite until evidence.
4. Pilot a real full-height native grouped page List outside nested RN scrolling, preserving Profile/Goals/Appearance/Pages/Help/About/Demo and Library hierarchy. User must review actual iOS and fallback captures.
5. Evaluate native sheet/Popover replacement separately for More, Go-to-Date and copy/move task workflows; document necessary RN exceptions explicitly.
6. Verify TypeScript, lint, existing functional/domain/persistence tests, actual iOS build + native module linking, physical first taps, VoiceOver, Reduce Motion/Transparency; keep Android/web/PWA and user visual acceptance independent.

**Not performed here:** complete npm suite, Swift compiler, iPhone UI, browser interaction, accessibility, Android/PWA or user visual acceptance. GitHub source review and web deployment cannot satisfy those gates.

**Do not jump to Phase 4 or delete fallback glass utilities based on this file.** Phase 2 remains **PARTIALLY IMPLEMENTED / DEVICE GATE OPEN**, followed by Phase 3 shared ordinary-motion preservation and Phase 4 fallback optical migration.

## Source-level corrective after first Vercel lint report
The first Phase 2 GitHub commit `b5b790317aa014527c38a6db3e116e0e6d7bb371` passed Vercel TypeScript but failed lint (`react-hooks/refs`) because the pan-responder `useMemo` captured a ref-reading dismiss callback. The corrective moves native alert presentation into an effect triggered by a simple boolean dismissal request; the native guard ref is now accessed only in the effect, not in render-time gesture construction. The existing fallback inline confirmation and protected FixedModal controls are unchanged. Native iPhone and platform acceptance remain NOT TESTED.
