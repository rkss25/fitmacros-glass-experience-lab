# 14 November 2026 — Logs date lens, routed Plus and compact goal rings

**Status: source experiment; native/visual acceptance pending.** Based on live main `9776e0fcb29634bffea0d853ea06e0dbdc1558a0` in the isolated Lab.

- **Date:** The existing seven-day swipeable DayCarousel retains its exact date model and click targets. A borderless un-tinted selected `dateLens` is rendered by the shared GlassSurface, using real native iOS regular GlassView on supported versions and an ordinary matte neutral fill in fallback. There is no enclosing capsule or manual optical decoration. Today remains blue when not selected.
- **Plus:** The existing LoggingProvider state, food catalog, search/suggestions, portion review, meal/date, camera/barcode, native voice and save gate now render within the routed full-page `/log-entry`, using shared Shell and PageHeader instead of the Plus FixedModal. Dirty discard is still confirmed; save goes back to the selected Logs day. Unrelated Manual Food and food-serving FixedModals are not rewritten.
- **Goals:** Daily MetricTile alone uses a compact SVG progress ring around the existing metric glyph, with the same value/goal and remaining/over/missing semantics and tap-through detail. Existing Insights tiles and chart calculations remain unchanged.

**Non-goals:** Do not change bottom navigation structure, relocation of Outlook, Library, nutrition definitions, backend, user data, or production as part of this focused UI experiment. The earlier discussion about a separate native prominent Plus is still a distinct pending navigation implementation, not implied by the date experiment.

**Mandatory acceptance checks (not yet executed):** real native glass/ring screenshots in both themes, transparency/reduced motion; rapid week swipes and selected date persistence; long nutrient labels/missing targets; Plus page first-open/back/discard, selected date/meal, keyboard, manual handoff, iOS camera/voice/barcode, duplicate-save prevention, Android back and native compilation. Avoid permanent snapshot/style locks during exploratory design.
