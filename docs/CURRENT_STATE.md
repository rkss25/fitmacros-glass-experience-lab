# Current state — native iOS Glass Experience Lab

**Source reviewed:** GitHub main `13aafb998331cc7fb11a8363ac56fde060b574ad` (14 November 2026). This file describes the resulting source-cleanup checkpoint, not an iPhone-accepted product. Re-pin live main before implementation.

## Active authority

[Apple-standard system controls](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md) → [iOS-only execution](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) → [engineering](ACTIVE_ENGINEERING_CONTRACT.md) / [architecture](ARCHITECTURE.md) → [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). The earlier [native-first shared-experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) and older visual/fallback phase reports are historical.

## Verified source architecture

- Expo SDK 58 and React Native 0.88.1 with SwiftUI/UIKit system controls; app.json targets iOS only.
- Native bottom navigation: Logs, Insights, Library plus an independent system-prominent Log Food action. Existing full-screen LoggingProvider is preserved.
- Simulator is inside Insights via shared SegmentedTabs / NativePeriodTabs; metric details use the same system owner. Old /outlook route redirects.
- DatePicker / MultiDatePicker use native iOS owners. TypeScript-only generic companion modules are guards, not active fallback interfaces.
- Business logic, stored diary, recipes, 37 nutrients, Copy/Move/Copy Day, camera/voice, goals, metrics, Simulator engine/report and external links are preserved.
- Retired web E2E, custom date-wheel/date-strip and detached-Plus source islands are recorded in [the cleanup ledger](REPOSITORY_CLEANUP_2026-11-14.md). No full-app runtime regression PASS is implied.

## Open P1/P2

1. P1 native calendar: Podfile.lock still requires real CocoaPods regeneration, successful local-module autolinking and Xcode compilation.
2. P1 Shell/PageHeader/HeaderChrome: RN title/header placement is not yet a native navigation-toolbar implementation.
3. P1 ModalPresentation: custom RN sheets/gestures/animations and nested confirmation lifecycle still require coordinated Apple-native integration.
4. P1 GlassSurface/GlassControl/MatteAction: verify and remove any competing RN/native feedback on system control roles.
5. P2 keyboards/safe areas, hosted picker sizing, intrinsic Dynamic Type, VoiceOver and performance remain untested on device.

See [classified engineering audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md). No large UI-owner migration is part of this cleanup.

## Evidence

SOURCE INSPECTED for affected paths and import graph; Git object/candidate checks must be distinguished from executable tests. TypeScript, ESLint, domain suite, Expo iOS bundle, CocoaPods, Swift/Xcode, device, accessibility and user visual acceptance remain **NOT TESTED** unless a later exact-SHA report records actual execution. [Quality gates](QUALITY_GATES.md); [handoff](HANDOFF.md).
