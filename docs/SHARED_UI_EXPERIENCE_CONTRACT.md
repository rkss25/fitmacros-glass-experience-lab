# Shared UI experience contract — iOS only

The current authority is [Apple-standard native policy](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md) plus [iOS-only architecture](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and the [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). The [11 November shared-experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is historical where its fallback styling, customized Liquid Glass or animation requirements conflict.

## High-fidelity content visual recovery

The 14 November 2026 [Foodnoms-referenced visual recovery](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md) governs content typography, grouped rows, screen gutters, cards, dark/light content surfaces and layout comparisons. `IMG_6736.jpeg` is the fitmacros baseline comparator, not a Foodnoms reference. Keep Foodnoms visual structure as the reference but preserve native Apple-provided navigation, menus, picker behavior, motion and material; preserve fitmacros colors, content and product requirements.

## One product, appropriate owners

- NativeTabs own Logs, Insights, Library and the one separate system-prominent Log Food action. Never add an overlay Plus or revive Outlook as a tab.
- SegmentedTabs → NativePeriodTabs.ios owns both Insights | Simulator and metric-detail period selection. One system control, one selected-state callback; no JS animated indicator.
- Logs date: DayCarousel.ios uses an app-specific seven-day SwiftUI Button shortcut while the complete Go to Date calendar remains Apple DatePicker. Task dates: DateCalendar.ios and the local FitmacrosCalendar Swift module use standard DatePicker/MultiDatePicker. Birthday uses the system bounded date picker. Do not hand-fill today/selection colors.
- Shared menus, grouped lists, value pickers and native buttons use genuine supported Apple controls. RN hosts remain responsible for appropriate app content and brand-specific nutrition charts/metrics, not additional native-feedback layers.
- Source migration now delegates main/secondary header titles and actions to nested native Stacks and SDK 58 Stack.Toolbar, and modal animation/presentation to UIKit page/form sheets. Retained task content, product-specific actions and inline dirty confirmations remain in React Native; full device/keyboard/VoiceOver/visual acceptance is **OPEN**. Ordinary app content controls still need consumer-by-consumer native-role review.

## Consistency and behavior

Equivalent roles share one canonical component and accessible action semantics. Preserve original fitmacros content, restrained typography, system blue where applicable, meal/nutrient identity, screen structure and navigation. Never replace complex Copy/Move/editing with a placeholder or lose unsaved/dirty/cancel flow. SwiftUI determines native glass, control feedback and motion; do not add app-authored springs, artificial blur or duplicate tap handlers.

Check safe areas, Dynamic Type, VoiceOver, Reduce Motion/Transparency, keyboard, dark/light, fast tap and navigation transitions on an actual iPhone before a visual PASS. No new layout-specific snapshot/regex tests for unapproved geometry. [Quality gates](QUALITY_GATES.md) · [Native issue register](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).
