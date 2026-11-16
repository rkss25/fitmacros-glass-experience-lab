# Canonical shared component registry — native iOS-first

**16 November 2026 | source audit against `405aefd74d781d3b740fd1237984c5fdbd340cde` (prior to this consolidation).** The user requires **one canonical component per semantic role, used by every relevant screen**. This register records the actual active owners, their known consumers, platform boundaries and outstanding validation, rather than proposing a new parallel design system.

**Authority:** [ownership contract](SHARED_COMPONENT_OWNERSHIP_CONTRACT.md), [engineering constitution](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), [native-first plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), and [quality gates](QUALITY_GATES.md). Re-pin the live GitHub `main` before every implementation; actual source wins over this static inventory if newer code exists. The current focus is native iOS UI within the Expo/RN + SwiftUI/UIKit hybrid. Android/web renderers are retained, not redesigned. Not all rows are visually accepted.

## Canonical component ownership

| Semantic role | Shared owner / iOS renderer | Verified consumers / usage | Source status and boundary |
| --- | --- | --- | --- |
| Primary bottom navigation | `app/(main)/_layout.ios.tsx` genuine `NativeTabs` | Logs, Insights, Library, one system-prominent Log action; `app/(main)/log.tsx` triggers logging and returns | **ONE ACTIVE NATIVE OWNER**. `Shell.tsx` draws fallback-only navigation. iPhone Plus hold/selected-state still pending |
| Main header and quick actions | `Shell.tsx` action registration + `NativeAdaptiveHeader.ios.tsx`, `HeaderActionGlyph.tsx`, `headerMaterialMath.ts` | Logs quick actions, route-specific secondary menu/header actions | **SHARED** action semantics and geometry, OS-native capsule. Distinct from tab navigation |
| Secondary page header | `PageHeader.tsx` + `HeaderActionGlyph.tsx` / `GlassControl` | Metric details, Settings and secondary pages | **SHARED** role; title, Back, optional Create use the same 44pt geometry |
| Fixed and floating modal presentation | `ModalPresentation.tsx` (`FixedModal`, `FloatingModal`) + `headerMaterialMath.ts`, `modalGeometry.ts`, `GlassSurface.tsx` | Go to Date, Copy Day, Copy/Move, Food Details, Widget Manager, logging and other task sheets | **ONE PRESENTATION OWNER, TWO INTENTIONAL ROLES**. No per-screen modal-shell forks. Exact iPhone corner and clearance QA open |
| Modal actions | `ModalActionGlyph` within `ModalPresentation.tsx` + `GlassControl` | Shared fixed/floating X, Check, Share and Erase | **SHARED** icon/control geometry. Modal action controls differ intentionally from isolated native system buttons |
| Native calendar/date grid | `DateCalendar.ios.tsx` -> `FitmacrosCalendarModule.swift`; `DateCalendar.types.ts` is the shared typed contract | `GoToDateSheet.tsx`, `CopyDaySheet.tsx`, `MealDestinationSheet.tsx` (Copy Food/Meal and Move); `FormDropdowns.DatePickerField` | **ONE SOURCE iOS RENDERER** after this consolidation. Android/web retain `DateCalendarFallback.tsx`. Missing module surfaces an explicit error, not a second iOS calendar. Native compile and live behavior pending |
| Birthday date picker | `DateOfBirthPicker.ios.tsx` using native SwiftUI graphical DatePicker | `DateOfBirthField.tsx` onboarding/profile birthday selection | **DISTINCT ROLE**: restricted date-of-birth range; not a duplicate general-purpose copy/move calendar |
| Logs week navigation | `DayCarousel.tsx`, `weekCalendar.ts`, `weekSwipe.ts` | Logs seven-day strip | **DISTINCT ROLE** from a month/day date picker; retains its swipe/selection logic |
| General form dropdown | `FormDropdowns.tsx` (`SelectDropdown`), `SelectionField.tsx`, `NativeValueMenu.ios.tsx` | Food/form selection fields | **SHARED** iOS native value-menu adapter; fallback anchored menu retained |
| Source/destination meal selector | `MealChoiceField.tsx` + `NativeValueMenu.ios.tsx` + `mealSelection.ts` | Copy Day Source Meals, Copy/Move Destination | **SHARED** four real meal categories and selection semantics, without screen-specific picker versions |
| Segmented content tabs | `SegmentedTabs.tsx` + `NativePeriodTabs.ios.tsx` system segmented control | Insights/Simulator, metric details | **SHARED** owner; native feedback stays system-owned and non-iOS retains the approved sliding selector |
| Destructive confirmations | `ConfirmationActions.tsx` + `submissionGate.ts` | Clear Day, Discard Changes and other contextual delete/clear flows | **SHARED** content and once-only submission guard; same modal presentation owner where applicable |
| Native contextual action menus | `NativeActionMenu.tsx` with `NativeMealActionMenu.ios.tsx` adapter; `mealActionModel.ts` for meaning | Meal actions / contextual Food row action triggers | **SHARED** native MenuView interaction; `ContextualMenu.tsx` is non-iOS presentation. Header menus have a distinct SwiftUI host role |
| Grouped page lists | `NativeGroupedList.ios.tsx`, `NativeGroupedList.types.ts`; `SharedList.tsx` fallback | Library and Settings | **SHARED SECTION/ROW MODEL**, platform-owned presentations; not the contextual-menu row anatomy |
| App surface/material | `GlassSurface.tsx`, `HeaderChrome.tsx`, `transparencyPreference.ts` | Modal chrome, main/secondary controls, native glass where supported | **SHARED MATERIAL CONTRACT**. Apple optics native-only; fallback opaque and unchanged |
| Standard functional buttons | `GlassControl` and `MatteAction.tsx` by role; `SystemGlassAction.tsx` / `NativeLiquidButton.ios.tsx` for isolated native actions | Modal actions, secondary headers, form/confirmation actions and selected camera/voice actions | **DISTINCT EXPLICIT ROLES**; do not introduce a fourth screen-specific action renderer. Native isolated button vs shared modal hitbox may legitimately differ |
| Typography, sizing and color | `tokens.ts`, `headerMaterialMath.ts`, `HeaderActionGlyph.tsx` | All relevant screens and reusable components | **CANONICAL TOKENS**. Do not create local copies of shared sizes/selected colors to fix isolated screenshots |
| Content-field and common form anatomy | `SelectionField.tsx`, `kit.tsx` (`Field`, `Button`, `ChoiceOptions`), `FormDropdowns.tsx` | Profile/goals/forms, Food Details and settings editing | **SHARED BASIC FORM PRIMITIVES**; native picker ownership stays within the relevant adapters |

## How to decide whether something is a duplicate

1. Same semantic control, same platform, same function/interaction, different visual logic = **duplicate, consolidate**.
2. Same feature data/callbacks, different standard platform implementations (native iOS versus Android/web) = **valid adapters**; do not style Android/web during current iOS phase.
3. Different native roles (main tabs versus content segmented tabs; Logs week carousel versus date picker; DOB picker versus date-copy calendar; fixed task sheet versus floating contextual popup; page list versus context menu) = **valid distinct components**, even when they reuse actions or data.
4. Dormant historical alternatives are **audit candidates**, not automatically safe to delete. Examples to verify for zero active imports: `NativeDetachedLogAction.*`, older `LiquidPlusAction.*`, legacy native tab/chrome paths. Retire only with dependency and build evidence.

## Native calendar consolidation checklist

- [x] One `DateCalendarProps` contract in `DateCalendar.types.ts`
- [x] One source-level iOS renderer in `DateCalendar.ios.tsx`; explicit missing-module message, no silent RN calendar
- [x] Existing non-iOS calendar retained with the same event/data contract
- [x] `GoToDateSheet`, `CopyDaySheet`, `MealDestinationSheet` and `DatePickerField` already call `DateCalendar` rather than implementing a second calendar
- [x] Local CocoaPods podspec added and `ios:prepare` checks pod installation, not merely autolinking discovery
- [ ] **NOT TESTED:** `npm run ios:prepare` against installed dependencies and fresh Podfile.lock
- [ ] **NOT TESTED:** native Swift/Xcode compile and actual iPhone day-grid / month/year wheels
- [ ] **PENDING:** user acceptance of all Go to Date / Copy Day / Copy Food / Move / food date picker layouts and interactions

## Delivery gate

For every UI batch, record the canonical owner, all callers, any duplicates removed, changed files, native build/source results, real iPhone evidence, and user sign-off separately. A source-integration commit does not imply that the native app was built or the visual issue accepted. Never update the code by adding another UI renderer merely to bypass a build/integration defect.

