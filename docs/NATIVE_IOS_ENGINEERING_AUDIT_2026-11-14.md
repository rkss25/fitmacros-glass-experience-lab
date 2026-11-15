> **15 NOV 2026 CURRENT SOURCE CORRECTION:** Main and secondary header source ownership has been migrated to Expo Router native Stack and Stack.Toolbar; three primary tab routes are now nested stacks. Shared Fixed/Floating sheets now present using native UIKit page/form sheets rather than React Native PanResponder and custom spring/geometry; dirty/in-flight draft retention, submission callbacks and nested inline discard remain wired. Older rows below describe findings at the 14 Nov review base and are historical, not claims about current main. All reported iPhone tap/layout, Calendar CocoaPods, Swift/Xcode, native keyboard/dismissal and VoiceOver gates remain **OPEN / NOT TESTED**. See [native source integration](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#remaining-phase-native-source-integration-15-november-2026).

> **14 NOV 2026 FOLLOW-ON REPOSITORY CLEANUP:** The initial source base recorded below predates [the cleanup register](REPOSITORY_CLEANUP_2026-11-14.md). The open P1/P2 native migration and Xcode/device gates remain unresolved. Cleanup of dormant legacy source or tests must not be credited as completing those issues.

# Native iOS engineering audit and corrective status — 14 November 2026

**Source base:** `02b57195d0a390eae92cf65fee3681f8df90912f` (`rkss25/fitmacros-glass-experience-lab`, main). **Authority:** [Apple-standard iOS reset](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md), [iOS-only contract](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), and the most recent explicit user direction.

**Status: targeted source corrective, not completion of the requested five-phase whole-app migration.** No native build, installed development client, screen measurements, benchmark, accessibility inspection or user visual approval has been produced. Do not equate a verified Git object or a source review with an Xcode/iPhone PASS.

## Current responsibility map

- Native tab bar / prominent Log Food: `app/(main)/_layout.ios.tsx`; the `app/(main)/log.tsx` trigger returns to the last real tab, then opens the existing `LoggingProvider` full-page route. Do not add a second logging implementation or custom Plus overlay.
- Insights and metric details: `SegmentedTabs.tsx` delegates to one real native `NativePeriodTabs.ios.tsx`; preserve Simulator's existing state, projections, scenario editor and PDF output.
- Dates: `DayCarousel.ios.tsx` and `DateOfBirthPicker.ios.tsx` use `@expo/ui` SwiftUI DatePicker; `DateCalendar.ios.tsx` uses local `FitmacrosCalendarModule.swift` for standard graphical DatePicker and MultiDatePicker. No custom selected-day colors or springs.
- Headers: `Shell.tsx` and `PageHeader.tsx` still place titles and actions in React Native; `NativeAdaptiveHeader.ios.tsx` owns only the Apple menu/button controls.
- Sheets: `ModalPresentation.tsx` currently implements `FixedModal` and `FloatingModal` with React Native animations/gesture responders; consumers include notification, food and meal editing, Go to Date, Copy/Move/Copy Day, Widget Manager, Simulator editor, confirmation, and voice.
- Domain: `src/domain/`, `src/data/`, shared preservation state, saved records and all 37 nutrients remain authoritative and untouched by this narrow integration correction.

## Issue and evidence register

| ID | Severity | Evidence and root cause | Correction / required next action | Verification |
| --- | --- | --- | --- | --- |
| IOS-01 | P1 | **CONFIRMED SOURCE:** `app.json` included web/android configuration and omitted `platforms: ['ios']`, contradicting the active target and `verify-governance-consistency.mjs`. | Set only `expo.platforms=['ios']`; remove inactive platform blocks. | Source structure check; executable governance remains NOT TESTED here. |
| IOS-02 | P1 | **CONFIRMED SOURCE:** native `FitmacrosCalendar` had Swift/config but no iOS podspec. Committed `ios/Podfile.lock` still listed removed `FitmacrosBottomChrome` and lacked `FitmacrosCalendar`. Copy/Move/Copy Day depend on multi-date native view. | Add the local CocoaPods spec; make `ios:prepare` refuse success unless the calendar pod is linked and the old pod is gone. Regenerate `Podfile.lock` through actual CocoaPods on macOS. | Podspec Ruby syntax check only; autolinking / Swift / iPhone NOT TESTED. Open until rebuilt client passes. |
| IOS-03 | P1 | **CONFIRMED SOURCE OWNERSHIP:** `Shell.tsx`, `PageHeader.tsx`, `HeaderChrome.tsx` retain RN absolute header/title and scroll material placement with a native button/menu host inserted separately. | Coordinate migration to native navigation bars/toolbars with every route and scroll consumer; preserve action registry. Do not move controls independently. | OPEN; real layout/scroll/tap inspection NOT TESTED. |
| IOS-04 | P1 | **CONFIRMED SOURCE OWNERSHIP:** `ModalPresentation.tsx` owns custom entry/exit, drag, backdrop, keyboard and retained nested confirmation rather than standard system sheet/alert behavior. | Migrate shared simple sheet and confirmation roles only after enumerating all consumers and lifecycle constraints; preserve dirty, cancellation, nested editing and submission gates. | OPEN; native dismissal/keyboard/device NOT TESTED. |
| IOS-05 | P1 | **CONFIRMED SOURCE COMPOSITION:** `GlassSurface.tsx` still combines interactive native GlassView with RN Pressable/long-hold animation, and `MatteAction.tsx` owns separate RN pressed layers for some semantic actions. | Classify each consumer by its actual owner; replace system-control roles with supported Apple Buttons/menus; avoid duplicated press feedback and keep domain-content gestures. | OPEN; double-feedback outcome is RUNTIME RISK, not observed defect. |
| IOS-06 | P2 | **SOURCE-LEVEL RISK:** `FixedModal` subtracts keyboard height from its own geometry and wraps that geometry in an iOS `KeyboardAvoidingView` with padding. | Test on device and choose one safe-area/keyboard adjustment owner; avoid speculative edit without reproducing editor behavior. | OPEN; overlapping/clipping NOT TESTED. |
| IOS-07 | P2 | **SOURCE-LEVEL RISK:** compact and graphical SwiftUI `Host` frames use explicit heights, while the surrounding RN sheets use fixed/estimated geometry; Dynamic Type may change intrinsic size. | Inspect long labels, Dynamic Type, compact and multi-date pickers on small/large iPhones. | OPEN; device rendering NOT TESTED. |
| IOS-08 | P2 | **SOURCE-LEVEL RISK:** SwiftUI date bounds/selected-date props and JS ISO day keys cross a native bridge that has not compiled/linked in the current iOS project. | Exercise min/max, late prop updates, local time/day boundaries, multi-date re-open, rapid selections after `ios:prepare`. | OPEN; Swift build/device NOT TESTED. |
| IOS-09 | P2 | **SOURCE-LEVEL RISK:** `Shell.tsx` tracks scroll progress in RN state and routes updates through `NavMotionProvider`, with title/material animation on the JS side. | Profile actual render/scroll load before changing memoization or replacing state. | OPEN; no profiler traces or FPS evidence. |
| IOS-10 | P2 | **SOURCE-LEVEL RISK:** native form/menu hosts and page lists are shared, but their RN containment and iOS list scroll ownership must be reviewed with actual Settings, Profile, Library, meal and Simulator consumers. | Device geometry, VoiceOver, dark/light and keyboard acceptance; no single-screen cosmetic patches. | OPEN; visual/accessibility NOT TESTED. |
| IOS-11 | P2 | **CONFIRMED DOCUMENTATION DEBT:** old fallback guidance and UI tests remain for historical reference despite iOS-only execution; active override paragraphs prohibit using those as instructions. | Keep history, mark conflict as superseded; prune only after exact import/test/validator ownership review. | OPEN; full cleanup intentionally not claimed. |

**The P1/P2 classification describes impact if the risk manifests or the owner remains incomplete, not a fabricated device reproduction.** Earlier screenshot problems remain inputs for actual native QA, not independently verified against this source state.

## Source correction scope and preservation

The initial bounded correction touches the iOS platform config, local calendar podspec and guarded `ios:prepare` linkage gate. It must not modify business logic, nutrient schemas, demo persistence, auth, pricing, Firebase, external integrations, Simulator calculations, camera/voice routes, logging identifiers, or existing copy/move submission semantics.

No new native styling, custom Apple physics, mock fallback, visual snapshot tests, branch/PR, automation runner, or Vercel deployment is authorized.

## Acceptance gates — do not infer results

| Gate | Current evidence |
| --- | --- |
| Pinned source, inspected owners / docs | SOURCE INSPECTED (not exhaustive code/runtime audit) |
| Local podspec Ruby grammar | Syntax check only, not CocoaPods/Swift link |
| TypeScript, ESLint, domain regression, governance | NOT TESTED in the private-repo tool environment |
| `npm run ios:bundle` | NOT TESTED |
| `npm run ios:prepare` / CocoaPods module registration | NOT TESTED; `Podfile.lock` must be regenerated on a Mac |
| Fresh Swift/Xcode compilation | NOT TESTED |
| Real iPhone layouts, gestures, safe area and performance | NOT TESTED |
| Dynamic Type, VoiceOver, Reduce Motion/Transparency | NOT TESTED |
| User visual acceptance | NOT APPROVED |

**Next required integration:** on a Mac with Xcode 27 and installed SDK 58 dependencies, run `npm run ios:prepare`, inspect the resulting calendar pod and updated `ios/Podfile.lock`, then compile and exercise the real dated tasks. Complete the remaining header/modal/control migration as one coordinated, consumer-preserving change only with real native build and screen evidence. Recheck concurrent GitHub main before any subsequent guarded publication.
