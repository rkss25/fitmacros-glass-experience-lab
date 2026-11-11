> **HISTORICAL / NOT CURRENT VISUAL AUTHORITY (11 November 2026).** This document records an earlier source audit, design experiment, status or implementation. It does not override the user's newer [native-first, shared premium experience architecture](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), active [shared UI rules](SHARED_UI_EXPERIENCE_CONTRACT.md), or current [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). In particular, old fallback glass imitation, 1.13x bloom, 190ms dwell and premature visual lock-tests are superseded. Preserve factual historical evidence; inspect live code and later user approvals before implementing.

# Glass Lab — Interaction and Typography Coverage Matrix

**HISTORICAL SOURCE INVENTORY ONLY.** Its dated roles and old Simulator-placeholder claims do not describe current code or authorize implementation. The current shared role/parity contract is `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`; the live repository, not this inventory, decides actual owners and test scope. Use this file only to investigate earlier component coverage.
**Date:** 2026-10-25 • **Original baseline:** `22754f3b7d3adabf23c8198e4cc86c246df005ef` • **Follow-up source base:** `f1a6772971adc0978ea77b2da11375a9231acdc8` • **Status:** IN PROGRESS (no runtime proof).
This is a **source-derived file-level responsibility matrix, not an assertion that every individual control was behaviorally tested.** 17 app routes + 44 existing UI modules (61 total), plus the new shared `MatteAction` owner described below. Each row was catalogued from the pinned source. Exact per-control runtime verification remains a separate closure task.

**Legend:** A = genuine glass action; B = transient matte action; C = persistent neutral matte selection (plus separate temporary press); D = flat-at-rest sliding navigation; E = chart selection; F = Food Logs green calendar selection; N = no direct gesture/structural. Mixed-role files identify several kinds. Native iOS glass only on actually supported moving navigation/true glass controls. Web/PWA/Android flat navigation at rest and in motion. Selected != pressed != disabled.

## Routes, controls, modules and text roles

| Source | Controls/surface | Role | Canonical owner/material | Typography/content | Finding or pending gate |
|---|---|---|---|---|---|
| `app/_layout.tsx` | Router/host | N | Shell/LoggingModal | No visual copy | Host lifecycle pending |
| `app/about.tsx` | About information | N | SettingsPage | Body/heading | Read-only content; a11y heading review |
| `app/appearance.tsx` | Theme radio options, preview | C/B | local neutral radio / SettingsCard | Option title/body/helper | Press state not independent; RH-014 |
| `app/food-log.tsx` | Search, clear, category filters, food rows, View All, delete | B/C | kit/Button, Chip, MatteAction, local | Form labels/card text/action | Confirmation corrected; other local controls open |
| `app/goals.tsx` | Goal editor | B | kit/Button/Field, SettingsPage | Form labels/values | Generic button fill RH-006 |
| `app/index.tsx` | Landing/demo | B | kit/Button/Heading | Screen title/body | Generic button fill RH-006 |
| `app/insights.tsx` | Edit, Add, tile navigation | B/D | MetricTile / WidgetManager / local | Heading/metric/empty | Opacity controls still open |
| `app/library.tsx` | Search/filter/library results/more | B/C | local Pressables, searchFieldFill | List title, description, value | Comparison with Food Log filters pending |
| `app/manual.tsx` | Manual food fields/save | B | kit/Button/Field, FixedModal | Form labels/helper | Generic button fill RH-006 |
| `app/metric.tsx` | Tabs, chart, contributors, period arrows | D/E/B | SlidingSelectionFill, TrendChart, PeriodNavPill | Metric value/axis/detail | Chart clarity and text roles open |
| `app/onboarding.tsx` | Start/welcome/profile form | B | kit/Button, local Pressable | Title/body/field labels | Generic button fill RH-006 |
| `app/pages.tsx` | Page index | B | SettingsPage, kit | Heading/navigation labels | Source inventory only |
| `app/profile.tsx` | Editable section toggle, form fields | B | local Pressable, kit | Section title/field labels | RH-015 direct feedback pending |
| `app/resources.tsx` | Resources information | N | SettingsPage | Body/heading | Read-only |
| `app/settings.tsx` | Demo settings/reset | B | kit/SettingsPage | Section/helper/action | Destructive variant needs consumer review |
| `app/simulator.tsx` | Simulator placeholder | N | Shell | Body/heading | Content-only; no new feature |
| `app/today.tsx` | Daily tiles, date carousel, meals, confirmations | B/F/C | DayCarousel, MetricTile, MealSection, MatteAction | Metric/meal/confirmation | Confirm actions corrected; food/date exceptions preserved |
| `src/ui/CameraCapture.tsx` | Permissions, shutter, flash, flip, gallery | B/exception | Dedicated camera | Camera actions/help | Native/device permission feedback not tested |
| `src/ui/DayCarousel.tsx` | Week swipes/day cells | F | DayCarousel, weekCalendar | Date/day labels | Green day exception; swipe sync pending |
| `src/ui/Disclosure.tsx` | Section expansion/height/chevron | B | CollapsibleContent | Section header | First-frame reflow RH-017 unproven |
| `src/ui/FoodDetailsSheet.tsx` | Edit Food form | B | FixedModal, SelectDropdown, DatePickerField | Full nutrient label/form | g/mL truthful basis protected |
| `src/ui/FormDropdowns.tsx` | Select/date trigger, options, month arrows, cells | B/C | FloatingModal/local materials | Input label/date/cell | RH-004: material and feedback split |
| `src/ui/FullscreenCamera.tsx` | Capture workflow shell | B/exception | CameraCapture, GlassSurface | Camera labels | Device testing pending |
| `src/ui/GlassSurface.tsx` | GlassControl, flat/gliding fills | A/D | GlassSurface/usePressPop | Control label | Glass owner protected |
| `src/ui/GoalWeekSheet.tsx` | Nutrient detail, period, collapsibles | B/E | FixedModal/TrendChart | Detail/card/chart | Chart selection needs contrast review |
| `src/ui/HeaderChrome.tsx` | Blur/scroll presentation | N | ModalHeaderBlur | Title/header | Theme/scroll capture pending |
| `src/ui/LoggingModal.tsx` | Quick Log, suggestions, categories | B/C | FixedModal/local | Input/CTA/list | Review pressed, selected and input states |
| `src/ui/MealDestinationSheet.tsx` | Month/dates/meal selector | C/B | FixedModal/FloatingModal | Calendar/summary | RH-005 press/selected separation open |
| `src/ui/MealSection.tsx` | Food long press, menu, ellipsis, collapse | B/possible A | useMattePress, MatteAction, usePressPop | Meal/nutrient/action | Menu row fixed; ellipsis classification open |
| `src/ui/MetricGlyph.tsx` | Metric icon | N | NutrientIcons | Icon semantic | Check icon label via parent |
| `src/ui/MetricTile.tsx` | Widget touch/navigation, charts | B/E | useMattePress, TrendChart | Metric value/unit/caption | Shared content press already present |
| `src/ui/ModalPresentation.tsx` | Floating/fixed, backdrop/discard | A/B | GlassControl, MatteAction | Modal title/actions | Discard fixed; entrance, focus pending |
| `src/ui/MoreSheet.tsx` | More menu list | B | MatteAction | Row title/subtitle | Row fill corrected; native testing pending |
| `src/ui/NutrientIcons.tsx` | Nutrient icon and strip | N | nutrientLabels/tokens | Compact labels | Keep compact in tight rows |
| `src/ui/NutritionFacts.tsx` | Nutrient sections/totals | B/C | Disclosure, FixedModal, SelectDropdown | Full labels/detail | 37 fields/unknown/null protected |
| `src/ui/PageHeader.tsx` | Back/header action | A | GlassControl, local action | Screen heading/action | Check separation of genuine glass |
| `src/ui/PeriodNavPill.tsx` | Date-range previous/next | B | MatteAction | Date range/action label | Wrong glass scale corrected |
| `src/ui/SettingsPage.tsx` | Setting shells/containers | N | SettingsPage/SettingsCard | Heading/helper | Common text roles needed |
| `src/ui/Shell.tsx` | Bottom nav/More/headers/Share | A/D | GlassControl, SlidingSelectionFill | Nav label/header | 285ms and share lifecycle protected |
| `src/ui/TrendChart.tsx` | Bar and interval selection | E | TrendChart/chartAxis | Axis/tick/selected | RH-002 selected contrast not fixed |
| `src/ui/VoiceRecorderModal.tsx` | Voice transcript actions | B | FixedModal/local Pressable | Input/CTA/help | Disabled/transcript native behavior open |
| `src/ui/WidgetManager.tsx` | Add/remove/reorder/expand | B/C | FixedModal, pressFeedback | Section/metric labels | RH-016 feedback + RH-017 entrance pending |
| `src/ui/appearance.tsx` | Theme context | N | AppearanceContext | No text | Palette/state guard |
| `src/ui/chartAxis.ts` | Chart bounds/ticks | N | chartAxis | Numeric ticks | Do not rewrite calculations |
| `src/ui/glassRimGeometry.ts` | Rim paths | N | GlassSurface | No text | Native exceptions protected |
| `src/ui/headerMaterialMath.ts` | Header concealment math | N | HeaderChrome | No text | No source change |
| `src/ui/headerTransition.ts` | Header motion/phase | N | Shell | No text | Share focus cases pending |
| `src/ui/interactionMotion.ts` | Opacity helper/motion tokens | B/overlap | pressFeedback | No text | RH-006 audit all consumers |
| `src/ui/kit.tsx` | Button, Chip, Field, Heading | B/C | pressFeedback | Reusable heading/form/action | RH-006/019 open |
| `src/ui/metricMath.ts` | Value/date/unit formatting | N | metricMath | Metric numeric | Formatting role review |
| `src/ui/modalGeometry.ts` | Anchored menu placement | N | FloatingModal | No text | Flipping/clamping covered by unit test source |
| `src/ui/monthCalendarMath.ts` | Month/day math | N | FormDropdowns, MealDestination | Weekday/date | Locale semantics review |
| `src/ui/periodNavigation.ts` | Range shifts/labels | N | PeriodNavPill, app/metric | Period title | Do not alter date behavior |
| `src/ui/platformLayout.ts` | Responsive breakpoint | N | Shell | No text | 320–430px and desktop pending |
| `src/ui/tokens.ts` | Palette/material tokens | A–F owner | colors/flatCardSurface | No text | Resting fills protected |
| `src/ui/useMattePress.ts` | Matte animated press lifecycle | B/C owner | MatteAction, MetricTile, FoodEntryRow | No text | Existing card defaults preserved |
| `src/ui/usePressPop.ts` | Glass bloom/scale lifecycle | A owner | GlassControl, Shell, ellipsis/tab | No text | Matte consumers to be classified |
| `src/ui/weekCalendar.ts` | Week math | N | DayCarousel/GoalWeekSheet | Dates | No altered semantics |
| `src/ui/weekSwipe.ts` | Gesture decision | F | DayCarousel | No text | Swipe test pending |
| `src/ui/widgetMath.ts` | Insight aggregation | N | MetricTile/GoalWeekSheet/app/metric | Metric data | Original snapshots preserved |
| `src/ui/widgetPresets.ts` | Metric selection presets | N | WidgetManager/app/insights | Full metric label via domain | No feature scope |

## New shared component in first correction

`src/ui/MatteAction.tsx` — Roles B/C; `selection` uses unchanged neutral selection rest fill plus a stronger themed temporary fill; `row` is transparent at rest with the shared temporary overlay; `card` uses existing matte card fill/pressed color. Delegates animation/tap lifetime and cleanup to `useMattePress`. Its children, text and layout are authored by consumers. **Not** an alternative modal, GlassControl, navigation indicator or universal Pressable replacement. Source-only structural test `tests/app/matteActionContract.test.ts` guards ownership/consumer use; runtime feedback still not tested.

## Typography role map — expected authority, not a mechanical size replacement

| Semantic role | Existing family/typical consumer | Audit rule |
|---|---|---|
| Screen title | `kit.Heading`, `PageHeader`, `SettingsPage` | Consistent hierarchy and responsive wrap; no arbitrary all-caps conversions |
| Modal title | `FixedModal`, `FloatingModal` | Stable opening geometry, readable truncation and screen-reader heading |
| Section heading | `WidgetManager`, `NutritionFacts`, `MoreSheet` | One semantic level per section, not accidental metric-label substitution |
| Card title | `MetricTile`, `MealSection`, `app/metric` | Align across same-purpose cards; density-specific variations allowed |
| Metric number | `MetricTile`, `app/metric`, `GoalWeekSheet` | Numeric emphasis and tabular figures; never alter domain precision |
| Metric unit | `metricMath.metricUnit`, `NutritionFacts` | kg, kcal, g, mL appropriately; match value baseline and spacing |
| Input label | `kit.Field`, `FormDropdowns`, `FoodDetailsSheet` | Visible, accurate and accessible; disabled/validation states |
| Body/caption/helper | `SettingsPage`, `MoreSheet`, `LoggingModal` | Consistent hierarchy; prose stays sentence case |
| Text action/destructive | `MatteAction`, `kit.Button`, `MealSection` | Consistent emphasis and touch feedback; destructive red text, not generic red fill |
| Navigation label | `Shell`, `PeriodNavPill` | Stable during glide; selection is not a press |
| Chart axis | `TrendChart`, `chartAxis` | Avoid clipped labels, truthful bounds, sufficient contrast |
| Chart selected detail | `app/metric`, `GoalWeekSheet` | Stable preallocated layout, visible selected state, accurate period semantics |
| Empty/error/unknown | `app/insights`, `NutritionFacts`, `app/metric` | Truthful null/unknown labels; no fabricated values |

**Nutrient terminology owner:** `src/domain/nutrientLabels.ts`. Compact only when constrained: `Carbs`, `Fat`, `Net Carbs`; expansive: `Carbohydrates`, `Total Fat`, `Net Carbohydrates`. Category `Fats` is distinct. Do not clone its mapping in UI modules.

**Content review still required:** exact case of `Destination Meals`, `Select Meals`, `Average per Day`, `Edit Food`, `View All`, `Show More`; dates, weekday and locale formatting; decimals/separators, percentage spacing; dynamic type/reflow/line wrap; accessible names and state. Local font declarations were inventoried, but no numeric style has been declared incorrect merely by being local.

## Interaction states and validation matrix

| Role | Resting appearance | Pressed appearance | Selection | Accessibility/edge cases | Runtime evidence |
|---|---|---|---|---|---|
| A Glass | Native true glass/fallback approved optics | restrained responsive bloom/shine, no generic shrink | N/A | Label; disabled; long press and focus recovery | NOT TESTED |
| B Matte | Existing untouched card/row/action fill | temporary themed fill contrast; unmount-safe quick tap on migrated owner | Independent | Label; cancelled press; repeated taps; disabled | SOURCE corrected subset, runtime NOT TESTED |
| C Matte selection | Persistent quiet neutral fill | distinct transient fill | Selection remains until state changes | checked/selected states, multi/single semantics | SOURCE inventoried; runtime NOT TESTED |
| D Navigation | neutral flat selection, moving iOS glass only | gliding indicator | Persistent current destination/period | 285ms bottom-nav; separate Plus | SOURCE protected, runtime NOT TESTED |
| E Chart | unselected data visible | role-dependent feedback | clear selected bar/interval | selected/readability/axes/unknown values | OPEN RH-002 |
| F Daily date | approved green | no false choice change | exact active day must match data | day swipe/date key, screen reader current date | SOURCE protected, runtime NOT TESTED |

## Per-control closure required next

A later batch must expand each mixed-role row into individual JSX controls with: **file:line, visible label, onPress/onLongPress source, delegation proof, disabled/selected/cancel paths, material ancestry, typography role, semantic owner, keyboard/screen-reader effect, platform branch and observed pass/fail evidence.** A source inventory does **not** prove actual touch contrast, stable first frame, focus return, reduced-motion correctness or no duplication in nested render branches.

Do not claim RH-0 complete from this matrix alone. Re-examine new direct Pressables and classify their semantic roles before changing them. Do not add Actions or hosted test workflows. See `REPOSITORY_HEALTH_AUDIT_2026-10-24.md` for stable findings, risks and scope.

## Second batch — newly source-corrected responsibility map

| Owner | Migrated role | Preserve | Outstanding evidence |
|---|---|---|---|
| `Disclosure.CollapsibleContent` | First-frame initially open natural height; explicit toggle drives animation | Measured content updates snap without entrance reflow; Reduce Motion | Intermediate-frame screenshot/real device, toggle interruption, extremely small viewports |
| `MatteAction` + `useMattePress` | Configurable exact resting fill, theme-aware pressed fill; `immediate` preserves action timing | Source has one touch owner; only genuine glass uses pop/glow | Touch hold, disabled, rapid repeat, theme switch while pressed |
| `kit.Button/Chip` | Primary, secondary, quiet, danger and selected/unselected feedback | Existing resting colors and label typography | Web/PWA/native per-state appearance and destructive contrast |
| `FormDropdowns` | Field trigger, options, date picker arrows/cells | Existing anchoring, selected date green, calendar and locale math | Popup focus/return, keyboard, anchor bounds |
| `MealDestinationSheet` | Picker trigger, calendar arrows, date touch area, meal rows | Selected date/meal neutral fills, Copy/Move Cartesian semantics and IDs | 320px text fit, repeat selection, confirm disabled |
| `WidgetManager` | Group headings, add/remove, reorder arrows | Initial Active Metrics expanded and locked arrows disabled | First-frame modal capture, reorder and expand/collapse QA |
| `app/appearance` | Checked radio plus independent press | Current palette and local persistence | Dark/light/PWA switching |
| `app/profile` | Named inline Edit/Done controls | Profile draft/save/validation unchanged | Screen-reader labels and edit focus |
| `TrendChart` | Selected column uses neutral `flatSelectionColor` | No changes to axis/values/scaling or chart geometry | Selected/unknown/zero bars on phones in both themes |
| `scripts/audit-repository.mjs` | TypeScript AST file:line control classification/flags plus known guards | Existing tracked Git-path inventory and workflows | Run `npm run audit`, review output and remaining unclassified controls |

Prior table's OPEN labels describe the first batch's inventory; this follow-up map supersedes those **source dispositions only**. It does not mark visual or accessibility controls verified. Later work must still provide per-control handlers, classification, disabled/selected/pressed states, owner proof and executed tests. 

## RH-A semantic owner update, 25 October 2026 — pending executed QA and user approval

| Material role | Canonical rest → pressed light | Canonical rest → pressed dark | Example consumers |
|---|---|---|---|
| Content-card whole area | `#FBFCFD → #E0E2E5` | `#202023 → #17171A` | Widgets, food entry rows, card actions |
| Row on content card | Transparent → `#E0E2E5` | Transparent → `#17171A` | Library/Food Log results, ordinary list actions |
| Fixed-modal card row | Transparent → `#E0E2E5` | Transparent → `#242427` | More Sheet, Widget Manager, calendar chevrons |
| Fixed-modal sheet row | Transparent → `#E0E2E5` | Transparent → `#151518` | Widget Manager section headers |
| Floating menu row | Transparent → `#E0E2E5` | Transparent → `#17171A` | Anchored Copy/Move/Delete, dropdown options |
| Selection | Neutral `flatSelectionColor` rest, one deeper press | Neutral `flatSelectionColor` rest, one deeper press | Copy/Move, Appearance, meal picker, Chips |
| Copy/Move date cell | One 35px circle (not whole cell), original neutral rest | One 35px circle, no rectangular parent fill | Only date selection and touch share single indicator |
| Genuine glass | Original press shine/rim (unchanged) | Original press shine/rim (unchanged) | X/Back/header/ellipsis; never ordinary matte |
| Sliding navigation | Original neutral flat rest, iOS glass while moving only | Same | Bottom nav, period tab; intentionally excluded |

Any screen not reviewed here remains subject to a later control-by-control evidence gate. Camera-specific controls, real glass and scroll-fade interactions were deliberately not converted to ordinary matte. Remaining RH-B/C/D work needs separate approval; no claim of complete project health or visual signoff.

## 2026-10-26 new binding role matrix

The A/B/C role taxonomy above is HISTORICAL where it implies every matte action has pressed feedback. The active role map is `docs/APPROVED_INTERACTION_RESET_2026-10-26.md`: default NONE; opt-in darken for widgets, logged rows, action menus, search results and dropdown options; opt-in LIGHTEN on neutral confirmations. Selection filters/chips, text actions, disclosure headers, input fields, dropdown triggers, modal/background surfaces and date/period/chart indicators do not gain pressed fills. Flat icons use motion only, glass icons use illumination, bottom navigation remains untouched. Widget Manager moving row alone gets a transient highlight during reorder. Tests/docs must enforce positive AND negative consumer scopes.
