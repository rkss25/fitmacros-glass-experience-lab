# Canonical task recovery and Copy Day selection — 1 November 2026

**Authority:** Explicit user approval, superseding the earlier compact task contract. **Evidence:** source-level until rebuilt and checked on real devices.

## Copy Day semantics
- Copy Day defaults to **All Meals**, defined as every meal category with at least one logged food on the source day. Empty categories are not shown.
- Source Meals is a multi-select field using the common selection card and platform menu. All Meals is an action for toggling the available selection, not a stored meal or destination category.
- One or more source meal selections filter entries before copying. Copying duplicates each selected entry exactly once per selected destination date and preserves the original meal category, quantity/serving metadata, nutrient snapshot including nulls, and original source record. Unique copy IDs are created by the existing domain helper.
- Total and its inline expanded food list always reflect the currently selected source entries. Confirm requires at least one selected source entry and a destination date; submission gate prevents duplicate taps.
- Copy Day never remaps destination meal categories.

## Canonical meal-selection owner (approved follow-up)
- `MealChoiceField` is the single meal-specific selector used by Copy Food, Copy Meal, Move Food, Move Meal and Copy Day. It owns one `SelectionField`, the options, selected state, and web/Android anchored fallback.
- On iOS all meal selectors reuse the generic `NativeValueMenu`. All menu options render the same SwiftUI `Button` row and optional native checkmark. Single selection closes; multiple selection stays open through the supported system dismissal modifier. No alternate Toggle menu style for Copy Day or Copy Meal.
- Source Meals intentionally offers All Meals plus **only meals actually logged** on the source day. Destination deliberately offers all four valid target categories. This data difference never justifies different row styling, card geometry, checkmarks or feedback.
- Delete unused `NativeDestinationMealPicker` native/fallback adapters; do not introduce another dropdown or alter the calendar/modal sizing as part of this approved focused change.

## Other date-task locks
- Copy Food and Copy Meal always show Destination and allow one or more target meals. Move shows one destination. This behavior is different from Copy Day filtering.
- The native iOS date bridge and web/Android fallback use a single 42-day grid with direct month/year navigation. Selecting a displayed month or year changes the visible month but does not commit a date.
- Copy, Move, Copy Day, and Go to Date use the same bottom-task FloatingModal, shared floating radius, X/Check and **bounded internal scroll** for expanded content. Header remains visible. Total details expand inline in the same surface; there is no alternate modal.
- Do not add an opaque rectangle over iOS NativeTabs. The NativeTabs owner receives the shared bottom-task visibility state via its supported `hidden` property, with modal dismissal cleanup. Native dynamic hide/show and tab retention require real-device verification.
- Clear Day uses the same paired neutral confirmation controls as existing food/meal delete dialogs, without the former filled-red bespoke button.
- FixedModal stays 90% of usable height, with its existing shared main-header visibility and UIKit onDismiss ownership.

## Validation gates
- Source contract checks are distinct from real tests, native import/Swift compiler, React Native runtime, real iPhone/Android acceptance, accessibility, dark mode, and responsive browser/PWA rendering.
- Do not call device tab preservation verified until the Expo NativeTabs dynamic hiding lifecycle is tested on an actual current iOS build.
- Unrelated app routes, data persistence, auth, premium, SDK dependencies, and navigation item order are protected.
