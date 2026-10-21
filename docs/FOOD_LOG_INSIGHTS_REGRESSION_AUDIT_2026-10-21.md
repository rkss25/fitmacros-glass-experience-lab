# 2026-10-21 — Food Logs and Insights regression corrective audit

## Scope and authority
This ticket responds to the user's rejected screenshots and explicitly supersedes their rejected UI interpretations. **Workflow A** only: one work copy of current Lab main, proportionate tests before one guarded main update; no production changes, branches or alternate previews. UI must be judged by the user on real devices; green typecheck/deploy alone is not visual acceptance.

## Root-cause audit

| Failure | Root cause in previous revision | Corrective source owner |
|---|---|---|
| Food Logs oversized, contains Streak | `normalizeWidgets` used the same mandatory Streak/Calories/Combined preset for daily goals and Insights; `MetricTile` shared the same oversized presentation | `src/ui/widgetPresets.ts`, `src/data/demo.tsx`, `src/ui/MetricTile.tsx`, `app/today.tsx`, `app/insights.tsx` |
| Date remains visible while weekly selector displays | `Shell` passed mismatched scroll ranges into the header versus the date-strip context; subtitle existed at all times and used overlapping fade thresholds | `src/ui/headerTransition.ts`, `src/ui/Shell.tsx`, `src/ui/DayCarousel.tsx` |
| Selected date looks pale instead of green | The selection was implemented as a transparent pastel material | `src/ui/DayCarousel.tsx` — solid accent interior and glass-like border/inner highlights |
| Calorie detail modal hard-cornered, bottom-docked, overlong | The universal modal explicitly set bottom corner radius to zero on mobile; GoalWeekSheet used that bottom-docked presentation | `src/ui/NutritionFacts.tsx`, `src/ui/GoalWeekSheet.tsx` — rounded full-corner floating variant for chart |
| Dull meal-source chart | Muted meal colors were reused and chart legend sat outside the white chart wrapper | `src/ui/tokens.ts`, `src/ui/GoalWeekSheet.tsx` — brighter independent categorical palette, chart + legend together |
| Inconsistent metrics and nutrient imagery | Icons only rendered for Streak; other metric tiles and group headings were plain labels | `src/ui/MetricGlyph.tsx`, `src/ui/WidgetManager.tsx`, `src/ui/MetricTile.tsx` |
| Tap feedback depended on hold duration | Independent press-in grow and press-out restore spring cancel each other on quick taps | `src/ui/usePressPop.ts`, tiles + shared top action icons + Plus — self-completing sequence; brief navigation delay to show feedback |
| Top pill appears shadowed and screens vertically drift | Shared `GlassSurface` added drop shadow; content/header used different top inset values | `src/ui/Shell.tsx` — neutral glass without drop shadow, standardized header alignment |
| Floating bottom navigation obscures controls | A full-height ScrollView rendered interactable cards behind an absolute floating navbar | `src/ui/Shell.tsx` — reserve navbar viewport clearance without changing bottom-nav interaction |
| Duplicate screen logic and stale browser expectations | Reused configuration and tile presentation incorrectly, browser tests still referred to superseded Done/Required controls | Dedicated goal/Insight presets and layouts; updated Playwright checks |

## Locked screen contracts

**Food Logs:** compact cards only, with numeric intake vs dated goals and compact progress bars. Default goals: Calories, Protein, Carbs, Fat, Water. Streak and Combined Macros are NOT daily diary widgets, nor available in the Food Logs manager. Tapping a goal opens its detailed chart in the floating full-corner modal. Meal expansion, date-specific logs and USDA-record semantics remain unchanged.

**Insights:** larger analytical cards; Streak fixed first with trophy, Calories fixed second; full-width Combined Macros by default, followed by Protein, Carbs, Fat, Water, with optional nutrients. Streak and Calories are locked in **Insights only**. Detailed reporting and top-10 food-contributor logic is preserved; missing quantities remain missing.

**Managers:** distinct screen-specific normalized lists and persistence; one grouped white wrapper per section, group label/chevron outside; one lock icon before locked metric label only; Lucide move-up/move-down and drag grip, compact +/-; centered modal title, left X, right solid-accent circle with white check Save. Source can evolve without making Food Logs and Insights visually identical.

**Shared app:** 4pt-based spacing, neutral silver canvas, white cards, major semantic bright colors, low-priority blue micros. Date selected is solid-green with glass-like border, today stays accent when not selected, weekly page preserves weekday. Top action pill uses no drop shadow, maintains per-screen actions. Dates from weekly nav and compact header are mutually exclusive and reverse on up-scroll. Full press pop plays on short or long press.

**Modals:** no decorative handle. Swipe-down dismissal remains where appropriate and must not swallow drag-to-reorder interactions. Normal sheets and floating calorie detail have fully rounded corners and shared canvas/padding. Float chart has vivid meal bars and legend inside white chart wrapper.

## Canonical ownership and quality

- Date math: `src/ui/weekCalendar.ts` unchanged; synchronized visibility: `src/ui/headerTransition.ts`.
- Screen-specific widget configuration: `src/ui/widgetPresets.ts`, demo store.
- Screen-specific visual tiles behind one facade: `src/ui/MetricTile.tsx`. Shared only domain numbers, icon family, space and self-completing pop.
- Shared modal presentation: `src/ui/NutritionFacts.tsx`, one `presentation="floating"` variant for Food Logs weekly chart.
- Navigator and glass: `src/ui/Shell.tsx`; no per-screen duplicate action pill.
- Responsive desktop/laptop layout remains distinct from mobile browser/PWA/Android/iOS. Native Liquid Glass used where platform supports it; date pill's **solid** fill is intentionally not blurred away.

## Verification contract

Required before claiming PASS: configured typecheck/lint/app tests/web export with real command results. Browser Playwright and device interactions are NOT TESTED without actual recorded runs. Test new pure normalization and header behavior (`tests/app/widgetPresets.test.ts`), preserve older domain tests and update stale browser QA expectations. The user is the final design/functional acceptance authority. Document anything the tools could not run instead of relabeling as passed.
