# Phases 4–8 — iOS shared-component source integration and evidence register

**16 November 2026.** Source baseline `0a78d09fd0d37e12e13c6ef90b6ab53c3207061e`. This is an implementation checkpoint, **not an iPhone-approved release or proof of native compilation**. The canonical owners are inventoried in `CANONICAL_SHARED_COMPONENT_REGISTRY.md`.

## Phase 4: three semantic modal presentations

1. **Fixed task sheet:** the public `FixedModal` interface stays unchanged. On iOS its only active path is `NativeFixedModal`, built with `@expo/ui/swift-ui`'s lower-level native `BottomSheet` inside `Host` and `Group` (not the universal or Gorhom-compatible wrappers). This API exposes native `onDismiss` **after** the full dismissal animation for retained-draft safety and `onIsPresentedChange` for user-requested closure. `RNHostView` preserves existing React Native editors and state while the operating system owns sheet corners, entrance, dismissal and sheet gesture. The supported `interactiveDismissDisabled(dirty)` SwiftUI modifier blocks interactive dismiss on dirty drafts; the fixed-height detent uses `{height}`. It preserves `contentHeightHint`, nested picker scroll disable, `scrollToEndSignal`, keyboard-safe content, Check/X/Share/Erase, dirty-edit discard confirmation and `onDismissComplete`. A previous RN Animated/PanResponder fixed sheet remains **non-iOS only** until native build validation permits safe deletion.
2. **Contextual floating glass:** `FloatingModal` retains the single/anchored popup contract and actual `GlassSurface` native Liquid Glass material. iOS uses UIKit's modal fade and no competing JS pan or entrance-scale gesture. App-wide destructive confirmations still reuse `ConfirmationActions`.
3. **Bottom-floating glass:** `FloatingModal variant="calendar"` remains distinct and content-sized above the bottom safe area for Go to Date and DOB. Its iOS modal entrance uses native UIKit slide; it shares the same genuine GlassSurface/material and Check/X glyph owner. A source-level UIKit slide is **not** proof of the approved native grow/morph animation or exact iPhone corner match; those remain visible QA gates.

## Phase 5: one glass-action owner

`GlassControl` + `GlassSurface` now own all isolated UIKit GlassView-backed glass actions on iOS, including X, Check, Today, camera, voice and page actions. `SystemGlassAction` is only a compatibility forwarding adapter; the former standalone `NativeLiquidButton.*` SwiftUI Host renderer is retired because it introduced a second distinct layout/hitbox system for the same role. `NativeAdaptiveHeader.ios.tsx` owns the **distinct grouped capsule** and `NativeTabs` owns the system-prominent Plus. Matte content actions still use `MatteAction`. No RN scale or glyph substitution is added to native glass.

## Phase 6: consumer integrity

The `FixedModal` interface is reused by Copy Day, Copy Food/Meal, Move Food/Meal, food editor, Manual Food, Goals, Widget Manager, and Notifications-style compact bodies. Date selection retains its `DateCalendar`/DOB/Logs-week semantic boundaries. Confirmation content and its submission gate are unchanged. The system sheet must be tested with nested calendars, keyboard, scrolling, draft retention, outside dismissal and dark appearance before acceptance.

## Phase 7: repository health

Obsolete native isolated-button files are retired, and `scripts/verify-ios-only-source.mjs` now guards the native sheet path, dismissal protection, forwarding glass controls and three date owners. Old source-regex tests were repaired where they asserted obsolete modal ownership or an incorrect tab trigger count. No package versions, Podfile, native signing, domain data, diary history or simulator logic are changed. Preserve old non-iOS sheet code only as a documented, unreachable safety boundary until compile-and-install QA passes.

## Phase 8: evidence — do not conflate classes

| Gate | Evidence |
| --- | --- |
| Git source baseline, candidate tree and guarded commit | Git connector checks; record actual published SHA separately |
| TypeScript, ESLint, functional tests, repository source doctor, Expo dependency check | **NOT RUN** here (no checked-out repository/dependency install in execution environment) |
| Local Expo module discovery and CocoaPods linking | **NOT RUN**; checked-in `ios/Podfile.lock` still lacks `FitmacrosCalendar` |
| Swift/Xcode compilation, iOS install and launch | **NOT RUN**; requires a Mac/Xcode and native dependency installation |
| iPhone visual, gesture, safe-area, light/dark, VoiceOver, large text and user acceptance | **NOT RUN** |

### Mac gate — once the repository is available

Run from the repository root, preserving signing and existing native files:

```sh
git fetch origin
git pull --ff-only
npm install
npm run validate
npm run ios:prepare
grep -n 'FitmacrosCalendar' ios/Podfile.lock
```

Open `ios/fitmacrosLab.xcworkspace` in Xcode, build and install to the actual phone using existing signing, capture the Xcode error log if anything fails. Do **not** delete/recreate `ios/`, run a clean `prebuild`, manually fabricate the Pods lockfile or silently substitute an RN calendar.

### One consolidated device acceptance pass

- Confirm real installation/launch, native calendar module registration and no runtime red-screen/warnings
- Test Logs-only week strip, Go to Date single select/Today, Copy Day multi-select, Copy/Move source/destination and their nested calendar controls, month/year wheel and DOB wheel bounds
- Open, interact with and dismiss fixed task sheets: compact Notifications, full-height food editor, goals, Widget Manager; test keyboard, scroll-to-bottom, drag/swipe, dirty-discard and dismissal/reopen with draft retention
- Check glass Check/X/Today, voice/camera, header grouped action hitboxes and hold behavior, plus the system-prominent Plus long press without losing its glyph
- Inspect floating popup corner geometry and bottom-floating edge/spacing on this iPhone (incl. landscape if supported), native animation/grow quality, Reduce Motion/Transparency, light/dark contrast, Dynamic Type and VoiceOver
- Compare actual screenshots against the approved references; log exact issues for corrective source commits and obtain explicit user sign-off

**Release criterion:** do not mark Phases 4–8 device-complete until all mandatory local gates pass; source consolidation and tested native behavior are separate statuses.
