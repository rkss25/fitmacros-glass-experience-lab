# fitmacros Glass Experience Lab — active architecture

**Current target:** native iOS only. The [Apple-standard iOS design policy](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md), [engineering contract](ACTIVE_ENGINEERING_CONTRACT.md), [root instructions](../AGENTS.md) and [protected features](IMPLEMENTATION_PRESERVATION_REGISTER.md) govern all work. The [11 November native-first shared-experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is historical wherever it conflicts.

## Architectural boundaries

- **React Native / Expo SDK 58:** application routes, composition, product-specific content, integration and typed state contracts. Preserve existing custom nutrition charts and data views.
- **SwiftUI/UIKit / Expo UI / local Expo modules:** genuine Apple navigation, system Liquid Glass, menus, lists, pickers, native control feedback, transitions, alerts/sheets where supported and platform accessibility.
- **Shared TypeScript domain/data:** all 37 nutrients, diary persistence, entry IDs, ISO civil dates, meal/portion calculations, Copy/Move/Copy Day, Goals/Insights, Simulator scenarios and PDF report semantics. No duplicate native calculations.
- **Unsupported for now:** web, Android, PWA and Vercel previews. Some generic .tsx files remain solely for TypeScript/Metro compatibility and are not permission to rebuild a fallback UI.

## Canonical current source owners

| Responsibility | Current owner(s) | Verification status |
| --- | --- | --- |
| iOS bottom navigation and separate system-prominent Plus | `app/(main)/_layout.ios.tsx` and `app/(main)/log.tsx` | Source owner verified; device behavior NOT TESTED |
| Logs data and logging workflow | `src/data/demo.tsx`, `src/data/diaryEntries.ts`, `src/ui/LoggingModal.tsx` | Retain active functionality |
| Insights and embedded Simulator | `app/(main)/insights.tsx`, `app/simulator.tsx` | One Simulator state and report path; no separate Outlook tab |
| Insights and metric segmented content selector | `src/ui/SegmentedTabs.tsx` -> `src/ui/NativePeriodTabs.ios.tsx` | One Apple system segmented owner |
| Logs date control | `src/ui/DayCarousel.ios.tsx` | Apple compact DatePicker; existing date callback |
| Copy/Move/Go-to-Date multi-date picker | `src/ui/DateCalendar.ios.tsx`, `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift` and local podspec | CocoaPods/Xcode integration still NOT TESTED |
| Metric/Goal period navigation | `src/ui/PeriodNavPill.ios.tsx` | Standard SwiftUI buttons; device layout pending |
| Native header action buttons | `src/ui/NativeAdaptiveHeader.ios.tsx` | Buttons native, full shell/toolbar ownership unresolved |
| Native list/menu/value control hosts | `src/ui/NativeGroupedList.ios.tsx`, `NativeValueMenu.ios.tsx`, `NativeMealActionMenu.ios.tsx` | Consumer/host QA pending |
| Shared domain and nutrition logic | `src/domain/*`, `src/data/*` | Protected, not reimplemented in Swift |
| Simulator chart/report/export | `src/ui/ProjectionPathChart.tsx`, `src/ui/simulatorReport.ts`, `src/ui/simulatorPdfExport.ts` | Preserve existing calculations and output |

## Unresolved ownership — not accepted as native Apple system UI

| P1/P2 responsibility | Current source and observed architecture | Migration constraint |
| --- | --- | --- |
| P1 main navigation title/scroll chrome | `src/ui/Shell.tsx`, `PageHeader.tsx`, `HeaderChrome.tsx` own RN header/scroll layout | Coordinate native UINavigationBar/SwiftUI toolbar with all routes and action registration; no piecemeal overlay |
| P1 fixed/floating modal lifecycle | `src/ui/ModalPresentation.tsx` owns RN Modal, PanResponder, dismissal and keyboard behavior | Preserve notifications, confirmation, Copy Day, Copy/Move, dirty/save/discard and nested menu semantics |
| P1 competing visual/press feedback | `src/ui/GlassSurface.tsx`, `MatteAction.tsx`, `usePressPop.ts` and native hosts | Map each control's one gesture/feedback owner before removing any active path |
| P2 layout, intrinsic native Host size and accessibility | Several forms, headers and native SwiftUI views use explicit dimensions and RN containers | Verify iPhone sizes, keyboard, VoiceOver, Reduce Motion/Transparency, Dynamic Type and dark/light |

These are implementation targets for separately validated native corrective work. Removing obsolete tests or generic renderers does not mean these P1/P2 items are fixed.

## Shared ownership review rule

For any future UI correction, trace **screen -> shared component -> native host -> callback -> state/data/persistence**, including cancellation, disabled state, timing/race and accessibility ownership. Compare every equivalent consumer before creating another component. Native Apple roles may use separate SwiftUI renderers without duplicating shared business logic. Figma references, when explicitly approved and accessible, inform product-specific structure and tokens, never system-controlled glass motion or OS geometry.

## Evidence and maintenance

Consult [quality gates](QUALITY_GATES.md), [development workflow](DEVELOPMENT_WORKFLOWS.md), [native P1/P2 audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md), [current state](CURRENT_STATE.md), and [handoff](HANDOFF.md). Change this owner map only when source owners actually change. Preserve historical source maps through Git history, not competing 'latest' banners.
