# fitmacros Lab — current architecture

**Scope:** native iOS only. [Apple-standard policy](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md) and [iOS-only contract](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) take precedence. The [11 November native-first cross-platform plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is historical context. Protect [all preserved features](IMPLEMENTATION_PRESERVATION_REGISTER.md).

## Runtime layers

| Responsibility | Canonical files/owners |
| --- | --- |
| App routing and iOS NativeTabs | app/_layout.tsx; app/(main)/_layout.ios.tsx; app/(main)/log.tsx |
| Logging orchestration and state | src/ui/LoggingModal.tsx; src/data/demo.tsx; src/data/diaryEntries.ts |
| Native system selectors and dates | src/ui/SegmentedTabs.tsx; NativePeriodTabs.ios.tsx; DayCarousel.ios.tsx; DateCalendar.ios.tsx; DateOfBirthPicker.ios.tsx |
| Linked calendar module | modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift; FitmacrosCalendar.podspec; ios/Podfile |
| Menus/lists/pickers | NativeAdaptiveHeader.ios.tsx; NativeGroupedList.ios.tsx; NativeValueMenu.ios.tsx; NativeMealActionMenu.ios.tsx |
| Product content and graphs | MetricTile, TrendChart, ProjectionPathChart, MetricGlyph, NutritionFacts; React Native content |
| Shared nutrition/data/business rules | src/domain/*; src/data/*; Simulator calculation and report modules |
| Open native shell/modal conversion | Shell.tsx, PageHeader.tsx, HeaderChrome.tsx, ModalPresentation.tsx, GlassSurface.tsx, MatteAction.tsx |

Expo Router and React Native host product screens; Apple system UI owns controls and native presentation. Shared TypeScript is the sole business-logic authority. Never conflate platform-specific rendering with duplicate state or calculations.

## Active architecture boundaries

Navigation: three content tabs (Logs, Insights, Library) and one distinct native system-prominent Plus action. Simulator is an Insights section, not a tab; the legacy Outlook route redirects. Native iOS is the only supported platform. Generic TypeScript resolver companions are not a fallback design.

The calendar module podspec exists but the tracked Podfile.lock is stale until CocoaPods genuinely regenerates it on a Mac. Xcode/Swift, physical iPhone, VoiceOver, screen geometry and performance are NOT TESTED. The header, modal, keyboard and custom-feedback P1/P2 owner issues are open; see [engineering audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).

## Engineering and evidence

Follow [engineering contract](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), [quality gates](QUALITY_GATES.md), and [cleanup ledger](REPOSITORY_CLEANUP_2026-11-14.md). Do not revive web/Android/PWA development or make claims that source tests establish native visual correctness.
