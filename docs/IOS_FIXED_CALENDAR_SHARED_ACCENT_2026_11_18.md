# Go to Date fixed geometry and canonical accent — native iOS correction

**Date:** 18 November 2026  
**Repository:** `rkss25/fitmacros-glass-experience-lab`  
**Pinned source:** `5b55c6155ae5760063dd67bac94e044ce7e6764a`

## User-approved scope

1. **Go to Date never changes outer modal dimensions** when switching the day grid to/from the month/year native wheel.
2. **All accent-bearing controls use the shared fitmacros accent palette**. The iOS Plus button selected icon and native calendar (date selection, Today, Done/chevron) must use the same light/dark blue source as `colors.accent` used by text and filled controls.
3. **No vertical screen, header, control, sheet or surrounding spacing changes**. No independent screen-local resizers or color hex values.
4. Preserve Apple-owned native Liquid Glass, detached system Search-role Plus, one Log Food screen and the calendar's native SwiftUI wheel. Preserve event semantics, X-only Go to Date close, and Copy/Move date navigation.

## Root causes and canonical fixes

### Month/year still resized the Go to Date modal

- `DateCalendar.ios.tsx` still used conditional `350` vs `414` heights based on month/year chooser state; `GoToDateSheet.tsx` actively ran a `260` ms outer `LayoutAnimation`.
- Now the native calendar view **always stays at the original normal `350` pt height**. Both the day grid and the wheel occupy one native `292` pt calendar-content slot, beneath the existing `46` pt header. The two wheel columns remain `146` pt each and `292` pt high, with genuine `.pickerStyle(.wheel)`.
- Remove `GoToDateSheet`'s shell resize handler. The floating modal's variant, header, spacing, Today row and button, selected-day navigation, and X close stay unchanged.
- Copy Day and Copy/Move still receive `onMonthYearChooserChange` events for their own scroll/interaction management, but no calendar-height change occurs anywhere.

### Plus and calendar had independent blue owners

- `tokens.ts` now owns `accentPalette.light/dark`, including canonical base, pressed and tint states, and one `accentColorForAppearance` accessor. Existing `colors.accent` and the LIGHT/DARK theme dictionaries derive from this same palette. **The approved values are unchanged:** light `#007AFF`, dark `#0A84FF`.
- `app/(main)/_layout.ios.tsx` supplies `DynamicColorIOS` from that accessor (no duplicated hex). The Search-role Plus SF icon receives `selectedColor={nativeAccent}`. It remains neutral at rest and system-managed on touch; do not add custom press overlays, separate buttons, or second search views.
- The shared calendar receives its theme-resolved `accentHex` as an Expo native view prop. SwiftUI uses the converted value for its selected date, today highlight, arrows and Done. No `UIColor.systemBlue` or independent literal blue remains in that module.
- No color or layout changes to normal nutrient metric colors or other semantic palettes.

## Validation scope and honest evidence

Source-level checks verify that the iOS tab and native calendar both read from the canonical accent, Go to Date's source no longer resizes its modal, the native wheel's content size fits in the original calendar viewport, and Copy/Move's calendar callbacks remain connected. Regression contracts have been updated to reject the retired 414/356 pt heights and screen-local resize animation.

These checks do **not** establish Xcode/Swift compilation, native iOS system-search press/hold tint, rendered dark-theme glyph contrast, scroll-gesture quality, or pixel-perfect iPhone modal geometry. Those require a **new native iOS build** and actual device review. Apple-owned Search-role press feedback might impose system effects in addition to the selectedColor property; no custom workaround is authorized without device evidence.

### Device acceptance checklist

- Go to Date day grid ↔ month/year selection ↔ Done: modal outer top/bottom edges and Today row stay stationary; wheel selection centers correctly.
- Try both light/dark appearances, including a theme change with the app open: selected date, Today, Done, tab selected icon, accent-colored text and accent-filled controls all use theme-appropriate shared blue.
- Plus remains neutral at rest, selected/held state uses canonical blue where exposed by native system APIs, and its long-press/tap gesture or detached Search-role layout does not change.
- Copy Day and Copy/Move calendars retain correct selection/bounds and chooser event behavior.
- Screen and modal vertical gaps, existing safe areas, header/buttons and accessibility are unchanged.

**Execution gates:** JavaScript/TypeScript tests, dependency install, CocoaPods, Swift/Xcode builds, iPhone runtime and user acceptance are **PENDING**, unless separately verified with genuine evidence. GitHub source consistency and publication are separate from these gates.
