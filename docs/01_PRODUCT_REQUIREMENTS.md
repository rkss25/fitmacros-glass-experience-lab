# Product requirements — FitMacros Experience Lab
Status: approved directional requirements, with explicit unresolved commercial/provider details. This is a full-product mock-data lab, not production.

## Mission
Make food logging effortless while preserving FitMacros' advanced nutrition, burn estimation, adjustment, simulation and coaching capabilities. Minimal in layout; rich in meaningful color; fluid in motion; premium in execution. Inspiration: Foodnoms' clear grouping, progressive disclosure and fluid modal workflows, not its visual assets or exact branding.

## Primary surfaces
- **Today / Food Log**: date strip, clear daily calorie/macro status against saved targets, Breakfast/Lunch/Dinner/Snack entries, each with portion and full macro values. Tap to edit, move category, remove, view full nutrition, or reuse. Compact empty states.
- **Unified Add Food**: persistent Search or Ask text entry; microphone voice; scan control opens barcode and meal-photo modes; contextual manual Quick Entry; nutrition label scan. Each mode lands in one review and log experience. Don't require storing a captured photo.
- **Library**: Foods, Recipes and Meals with recent/favorite, search, create/edit, reuse and explicit save versus log actions. Manage Meals remains available.
- **Insights**: customizable widgets, 7-day snapshots, metric-specific chart types, tap-through week/month/year, weight check-in within Weight. Nutrient history from same ledger as Today.
- **Secondary tools**: Auto-Log, Adjustment and historical edits, Brain guidance and Burn/Activity, Simulator with scenario-only edits and PDF/report, Profile, targets, preferences, subscription, help, legal and account actions. Preserve unique existing capabilities without crowding primary navigation.
- **Public/auth**: coherent marketing pages, support/legal, demo login and onboarding, subscription explanation, PWA installation; native iOS/Android variants share functional semantics.

## Scope assurance
The [102-item capability matrix](08_FEATURE_PARITY_MATRIX.md) is the explicit acceptance scope. A shortened navigation does not authorize dropping production-equivalent behavior. The [read-only source trace](09_SOURCE_AUDIT_AND_NONREUSE.md) identifies selected source references, not a validated provider/runtime parity signoff.

## Functional rules
Food definition has one canonical base serving, units and nullable nutrition values. A dated log is a separate immutable nutrition snapshot with selected meal category and portion. Auto-Log occurrence is a separate schedule and must not silently mutate the definition. All totals, charts and reports derive from canonical mock state. Changes to a library food do not silently rewrite historic logs.

No fake real provider integrations: all AI, OCR, barcode, payment, auth and external activity data are simulated until explicitly authorized and connected. Preserve eventual HealthKit/Health Connect normalized steps, workouts/type/duration, active energy and weight as data contracts for Burn calibration and weight check-ins—not as a new exercise-tracking app. Mock state must remain interactive and persistent locally.

## Product behavior
Fast everyday use is prioritized. Show nutrition values and actions, not AI explanations or walls of copy. Advanced settings and ingredient inspection appear only on demand. Preserve user corrections and show clear review before logging. Support errors, offline, permissions, undo and accessibility. All desktop, mobile browser, PWA and native layouts require genuine testing, not merely a shared CSS breakpoint.
