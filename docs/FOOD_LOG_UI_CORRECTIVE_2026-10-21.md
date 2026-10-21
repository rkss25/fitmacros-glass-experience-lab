# 21 October 2026 — Food Logs UI follow-up, Superpowers corrective pass

## User-approved corrections
- Primary nutrient icons are **not reinterpreted**: Protein is the existing **Ham**, Carbs is the existing **Carrot**. `src/ui/NutrientIcons.tsx` owns those icon components, and `src/ui/MetricGlyph.tsx` reuses them rather than defining conflicting substitutions. Existing calorie/fat/water icons remain the same.
- Food Logs Calories is permanently **first**, **non-removable** and **non-reorderable**. Its manager uses one lock immediately before its label. Insights continues to lock **Streak first, Calories second**, with Combined Macros Insights-only. `src/ui/widgetPresets.ts` owns normalization for both defaults and persisted saved layouts, including legacy layouts with Calories omitted.
- Widget Manager has **no icons before group/section title labels**. The label and chevron remain outside a shared white wrapper. On collapse, the **white wrapper remains visible** with active count and up to three metric names; if more than three names are available it ends in an ellipsis. Category groups also show active/total context even if every metric is already activated; expanding presents remaining addable metrics or an all-active message. The active metrics section still supports +/- and Lucide move-up/down/grip handles.
- Top action pill and bottom navigation surfaces are translucent with backdrop blur (native glass where supported), **never a solid selected gray fill**. The moving bottom selection has a glass treatment with subtle light edge and transparency, with no glow. Sticky top navigation uses a *soft masked blur* behind scrolling contents, not a hard rectangular panel. Modal sticky header has a translucent blurred background as well, while the floating modal and CTA behavior remain intact.
- Meal heading **always** has an expand/collapse button, including empty and single-entry groups. Totals display **inside the white card in the same bottom location when expanded or collapsed**, with no extra total-divider line. The meal Add action is text **Add Food** instead of the circular plus. Empty meals have no invented totals.
- Keep one visual spacing system across screens; use existing UI owners and avoid refactoring unrelated routes.

## Root causes
- Two independent mappings of the same nutrient icon produced Ham-versus-Utensils and Carrot-versus-Wheat disagreement. Canonical mapping removes that duplication.
- Goals normalization filtered values but did not preserve a mandatory Calories element or fixed position, and manager lock logic considered only Insights.
- Collapsing a widget section unmounted its entire body, including the white wrapper; grouped choices disappeared when all active.
- The bottom active indicator was a flat `rgba(222,226,232,.77)` View overlay rather than blurred glass; the modal header used a nearly opaque fill.
- Meal expansion was artificially gated by `foods.length>=2`; expanded totals lived outside, collapsed totals lived inside.

## Validation & release
- App regression tests: `tests/app/widgetPresets.test.ts`, `tests/app/widgetGroupPreview.test.ts`.
- Browser regression: `tests/browser/today-revision.spec.ts` checks Calories manager lock, collapsed group summary, empty-category controls and fixed placement of meal totals. Visual glass and scroll-masking still require browser/device inspection.
- Follow strict **Workflow A**: working copy based on latest Lab main; scope-aware checks; **one guarded non-force commit to main**; Vercel auto-build. Do not touch `fitmacros-prod`. Native iOS/Android and actual user visual acceptance are separate gates; do not label unrun tests PASS.
