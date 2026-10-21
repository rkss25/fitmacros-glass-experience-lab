# 21 October 2026 — approved whole-Lab consistency and Food Logs/Insights refinement

## User-approved experience contract
This implementation retains the approved bright, neutral-glass Food Logs direction and covers the full Lab spacing rhythm across welcome, onboarding, food logging, library, simulator, settings and the shared shell. Do not reinterpret this as permission to redesign the application or enable production services.

### Global design system
- Shared `spacing` (4-point rhythm), `radii`, `widgetHeight`, semantic nutrient colors, subdued micronutrient blue and separate meal-source palette live in `src/ui/tokens.ts`.
- Consistent horizontal screen edges, section gaps, white content surfaces, neutral silver canvas and unobtrusive neutral glass. Use safe-area-appropriate navigation clearance.
- Interactive widgets spring-pop as a *whole*. Standard half-width widgets have shared minimum heights; full-width Combined Macros has its own height. Accessible font expansion may increase heights.
- Desktop browser uses an intentional sidebar/laptop layout; mobile browser, installed PWA and Android share flows; iOS can use native Liquid Glass.

### Navigation & date
- Weekly seven-date navigation; selected weekday persists on swipe; today shows accent text when not selected. Selection glides using a reused animated, accent-tinted glass pill.
- Food Logs header grows/shrinks with one scroll progress; compact date does not become visible until the weekly selector is fading away. No duplicate dates or clipped labels.
- One shared header action pill: Food Logs Share/Notifications/Settings; Insights Share/Edit/Settings; Library Settings; Simulator Settings. Smooth resizing; Settings rightmost. Bottom nav neutral, not green-lit.

### Food diary and modalities
- Collapsible meal heading has visible chevron. Collapsed: summary and nutrients inside white card with no divider. Expanded: entries inside card, nutrient footer outside adjacent to Add.
- Shared overlay supports downward drag without a visible handle; neutral canvas, consistent section padding, centered compact manager title with X cancel and check save.
- Voice and assisted logging remain constrained to actual Lab capabilities; no fabricated speech/photo nutrition inference.

### Widget Manager and defaults
- Active Metrics title and collapse control are *outside* one grouped white row surface. Other categories: Core Nutrition (for Protein, Water, Combined Macros), Carbs, Fats, Sugar, Vitamins, Minerals, Other when applicable. Avoid misleading Required/Additional/Available sections.
- Exactly one lock icon **before** Streak and Calories names; they are fixed as widgets 1 and 2. No separate right-side lock or remove control. They are non-removable, non-reorderable.
- Each other active row has minus on left, Lucide `move-up`/`move-down`, and a far-right `grip-vertical` drag control. Inactive rows have plus to add. Save persists, X cancels. Default: Streak, Calories, full-width Combined Macros, Protein, Carbs, Fats, Water.
- Streak uses a trophy and counts consecutive logged days without declaring the ongoing day broken prematurely. Combined macro bar proportions derive from source Protein×4, Carbs×4, Fat×9, and missing values remain explicitly partial.
- Existing persisted custom widgets migrate by inserting locked metrics first, preserving the rest; the old seed defaults migrate to the new defaults.

### Insights and chart detail
- Compact metric value is large. Beside it, muted `avg.` **above** muted units, never on one line. Weekly bars label M T W T F S S.
- Weekly/Monthly/Yearly is a segmented pill with a smoothly moving neutral-glass selection. Charts use a separate white rounded wrapper, axes and goals.
- Nutrient details show a separate contributors card: aggregate food snapshots by food ID in selected period, sort descending, first 10, Others aggregated with amounts and %; tap to show all. Selecting a chart interval filters contributors. Unknown nutrients do not masquerade as zero.
- Streak, weight and other non-food metrics do not pretend to have nutrient-based contributors. Weight history is not invented.
- Water retains USDA gram mass internally but uses approximate 1 g ≈ 1 mL display for ordinary water volume. This is food moisture, not a claim of beverage intake.

## Canonical implementation ownership
- `src/ui/tokens.ts`: spacing, radii, colors, widget dimensions.
- `src/ui/Shell.tsx`: responsive shell, animated top action pill, neutral bottom nav and scroll progress.
- `src/ui/DayCarousel.tsx`, `src/ui/weekCalendar.ts`: week navigation/animation/date math.
- `src/ui/MealSection.tsx`: collapsed/expanded meal visual contract.
- `src/ui/WidgetManager.tsx`, `src/data/demo.tsx`: manager UI and persistent order with locked positions.
- `src/ui/MetricTile.tsx`, `src/ui/widgetMath.ts`: shared tile and nutrient-contribution calculation.
- `app/metric.tsx`, `src/ui/TrendChart.tsx`, `src/ui/GoalWeekSheet.tsx`: detail views and charts.
- `src/ui/NutritionFacts.tsx`, `src/ui/LoggingModal.tsx`, `src/ui/VoiceRecorderModal.tsx`: modal presentation and dismiss behavior.
- Login, onboarding, settings, library, simulator, manual logging and food search use the same spacing scale; original data and navigation functions remain in place.

## Validation / honesty
Static source review and focused source-regression additions are not the same as a successful running app. Exact Vercel readiness, typecheck/lint/build status and browser/native UX acceptance must be checked and reported separately. Lab is for user-led iterative review; no change to production. Follow WORKFLOW_A_STRICT_DIRECT_MAIN: one coherent working copy, one guarded direct-main commit, one Vercel-linked deployment, honest USER REVIEW PENDING.

## Known platform checks that still require real devices or rendered browser
- Native iOS/Android camera permissions and glass fallbacks.
- PWA installation and device-specific safe areas.
- Finger gestures versus nested scrolling in overlays and date pager.
- Dynamic Type/VoiceOver/TalkBack and reduced-motion behavior.
- Real visual acceptance of spacing, modal contents, date transition and color balance.
