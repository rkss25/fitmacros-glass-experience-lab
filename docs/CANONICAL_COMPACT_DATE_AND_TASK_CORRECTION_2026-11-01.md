# Canonical compact date/task correction — 1 November 2026

**Authority:** User-approved corrections following physical iPhone screenshots. **Status:** source candidate; native build/device acceptance are separate.

## Locks
- Clear Day uses a compact centered FloatingModal confirmation, never FixedModal. Existing destructive behavior preserved.
- Copy, Move, Copy Day, Go to Date use the existing bottom-task FloatingModal. One measured content-driven panel: 350pt calendar, 104pt accessory, shared X/title/blue Check. **No internal task scrolling or reserved 650pt height**. All four tasks have aligned geometry at a given device size.
- One canonical DateCalendar for Copy, Move, Copy Day, Go to Date, and form DatePickerField. Both modes share exactly the same 42-cell calendar and accent-blue circular selection. The updated FitmacrosCalendar SwiftUI Expo module owns iOS single/multiple date presentation, differentiated only by selection semantics; web/Android/older unlinked iOS binaries use matching DateCalendarFallback.
- Copy All keeps the source meal (Breakfast to Breakfast) on each selected date. No Destination selector on Copy All. The main copying callback enforces this. Copy **single food** retains selectable destination meals and multi-selection. Move retains selectable destination meal.
- Copy All and Copy Day reuse Logs NutrientStrip in a compact Total card with a View Details text button. Full source-day/meal foods display grouped by meal in the FloatingModal's separate details presentation, which may scroll, rather than stretching the four task panels. No nested UIKit Modal presentation.
- Destination on Move and single-food Copy uses one outline-only SelectionField with native value menu and no explanatory text.
- Go to Date Today is a blue accent floating GlassControl button, changing the draft until Check is pressed.
- Bottom-task outer glass and silhouette use continuous 34pt corners. FixedModal top corner token is also continuous 34pt. Standard centered/anchored menus retain existing corner treatment; no changes to native Liquid Glass tab bar or header pill.
- Keep FixedModal at 90% and hide its underlying top navigation with the existing shared registry.

## Ownership and tests
DateCalendar.ios.tsx, DateCalendarFallback.tsx and modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift own calendars. ModalPresentation.tsx owns task geometry. LogTaskSummary.tsx reuses NutrientStrip. MealDestinationSheet.tsx owns Copy/Move logic; CopyDaySheet.tsx and GoToDateSheet.tsx compose their content. SelectionField.tsx owns outline/filled variants. app/(main)/today.tsx owns Clear Day confirmation and copy callbacks. Remove stale tests enforcing old dual calendars or fixed-height scrolling.

## Evidence gates
Source checks, TypeScript, zero-warning ESLint, web export, full regression and browser tests, native SwiftUI Xcode build, real iPhone interaction and user visual acceptance MUST be reported separately. An older iOS app without the bridge will show a fallback; that is not native validation.
