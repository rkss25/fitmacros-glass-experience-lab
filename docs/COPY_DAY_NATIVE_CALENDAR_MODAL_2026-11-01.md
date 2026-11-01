> **PRESENTATION SUPERSEDED (1 November 2026):** See [current canonical date/task contract](CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md). Old 650pt scroll, dual picker presentation, Copy All destination field, and unlimited inline Copy Day food preview are historical. FixedModal 90% and top-nav concealment remain binding.

# Historical Copy Day source — superseded modal presentation 1 November 2026

> **Superseded presentation:** See [current approved bottom-task modal and selection-field contract](SHARED_BOTTOM_TASK_AND_MODAL_CHROME_2026-11-01.md). Original Copy Day snapshot semantics remain binding, but its FixedModal/96%-height and old separate Destination trigger instructions below are retired.

**Authority:** Explicit user approval in current conversation, limited to these four related corrections. **Status:** SOURCE CANDIDATE. Xcode build, physical-iPhone interaction, dark/light/VoiceOver and user visual acceptance remain independent evidence gates.

## Product and interaction locks

- Logs ellipsis order is exactly **Go to Date**, **Copy Day**, **Clear Day**. Preserve the four Logs header icons and one-glass native header capsule.
- Copy Day duplicates **every** logged entry on the active source day to **each** selected destination date, preserving its original meal, food ID/name, grams, measurement metadata, nutrient snapshot (including null values), and source order. Each copy receives fresh ID and createdAt. Existing destination logs remain untouched. The source log is not modified. No meal remapping or Destination picker.
- The Copy Day FixedModal previews *all* source foods compactly under only populated Breakfast/Lunch/Dinner/Snack headings, with a multi-date calendar. Submission uses the existing synchronous one-pass gate. The confirmation is disabled for no foods/dates; duplicate dates are deduplicated. Failure keeps the dialog open.
- Destination Meals places a static **Destination** label left and a compact **value + ChevronsUpDown** native-menu trigger right. The system owns iOS menu press/presentation/dismissal. Copy retains persistent multiple meal toggles and Move uses single meal selection. No nested custom RN Popover on iOS. Web/PWA/Android keep the anchored fallback menu with equivalent behavior.
- Shared iOS FixedModal uses 96% of usable height and a width-derived top corner (clamp 38–48 pt), covering the persistent header glass while keeping centered X/title/Check, full scroll and safe-area bottom. Web/PWA/Android retain 95% height and established corners.
- Native iOS single-date selection uses Expo graphical SwiftUI DatePicker. For Copy Meal and Copy Day native multi-date selection, the local Expo module under modules/fitmacros-calendar wraps Apple MultiDatePicker. Dates cross React Native in ISO calendar-day form, not device-local timestamps. Regenerate CocoaPods and rebuild iOS to link the module. An existing binary without the module safely falls back to the shared React Native calendar, which is NOT equivalent evidence of native runtime correctness. Web/PWA/Android use that shared fallback.

## Canonical ownership

- src/domain/mealBulk.ts — copy-day snapshots, without changing Copy Meal Cartesian logic.
- app/(main)/today.tsx — Logs action list and selected-day source.
- src/ui/CopyDaySheet.tsx — food preview and one-pass confirmation.
- src/ui/DateCalendar.ios.tsx, DateCalendar.tsx, DateCalendarFallback.tsx, modules/fitmacros-calendar — native/fallback date presentation.
- src/ui/MealDestinationSheet.tsx and NativeDestinationMealPicker.ios.tsx — destination/menu presentation, original Copy/Move callbacks.
- src/ui/ModalPresentation.tsx — one canonical FixedModal geometry; no duplicate sheet.

## Validation

Source tests, typecheck, zero-warning lint, parity, web export, Vercel, native build, device and user visual acceptance MUST be reported separately. Device QA: true multi-date selection across months, month/year native navigation, iPhone corner geometry, sheet covering old header glass, modal scroll/bottom insets, menu anchored to trailing value, Copy vs Move semantics, Copy Day preview/counts and exact duplication, dark/light, Reduce Motion/Transparency, timezone boundaries and VoiceOver. No native compile or physical-device evidence is available in the authoring sandbox.