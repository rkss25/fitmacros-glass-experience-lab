# Canonical Copy / Move / Copy Day / Date task UI (1 November 2026)

**User-approved recovery:** Prior oversized native menu check, custom iOS calendar, expanding modal, unwrapped Total and large food headings are rejected. This is the sole active task UI contract. Old conflicting dated task instructions remain only historical.

## Source and destination semantics
- Copy Day defaults to every populated source category selected, lists only meal categories with logged source entries, and permits filtering to one or several. Copies preserve original categories and nutrient/serving snapshots, create unique IDs per selected destination date, and never edit the original source log.
- Copy Food/Meal chooses one or more destination dates and target meal categories. Move Food/Meal uses exactly one target date and one meal. Copy and Move must render the exact same sheet/chrome, calendar/field/Total layout, except selection multiplicity.
- There is no All Meals command or persisted category. All populated source categories begin selected, with independent toggles. No food or no chosen date disables confirmation. Duplicate-submit/error recovery and original domain helpers remain.

## One shared visual system
- `FloatingModal` bottom-task has **fixed** height and responsive native iPhone top corners from opening to dismissal, even with hundreds of food rows. Fixed internal scroll with X/title/Check always visible; Show Foods expansion scrolls to last food without resizing.
- iOS linked native module uses **real system graphical `DatePicker`** (single) and **`MultiDatePicker`** (multi), including Apple's month/year navigation. Do not recreate calendar grid or month/year menu in SwiftUI. Web/PWA/Android use the accessible 42-day fallback. Unlinked iOS uses Expo UI's existing native graphical DatePicker, with selected-date chips for multi-select; a rebuilt app enables MultiDatePicker.
- `MealChoiceField` owns one outline `SelectionField` and one `NativeValueMenu` native menu. All Source Meals and Destination rows are identical native compact `Toggle` checkmarks, not a large `Button systemImage` check. Only data options and single/multi dismissal differ.
- `LogTaskTotal` uses the same neutral transparent outline, radius, inset and label role as Destination. “Show Foods” expands inside the same sheet. Meals render as delicate centered separators (`— Breakfast —`) and food name / weight / macro strip stack vertically.
- `FixedModal` remains 90% height and retains its own top header hiding lifecycle. iOS NativeTabs remain real UIKit system tabs; no fake opaque covering.

## Evidence
- Real native rebuild required to verify Swift bridge and Apple month/year wheel. Web Vercel READY is not Swift compilation.
- TypeScript/lint/browser tests, source-level checks, Vercel deployment, physical iOS/Android and user visual acceptance each have independent PASS/FAIL/NOT TESTED state.
