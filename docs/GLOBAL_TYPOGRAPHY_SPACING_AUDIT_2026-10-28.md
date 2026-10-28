# Global typography and spacing audit — 28 October 2026

**Approved issue:** #8. Repository `rkss25/fitmacros-glass-experience-lab`, baseline main `68cd10ad27be9aee3448847eb12234d5e7d52715`. Workflow A direct GitHub main, pinned detached candidate and guarded non-force fast-forward.

## Audit first — source evidence

Repository tree contains 19 `app/` and 63 `src/ui/` TS/TSX files, of which many are headless utilities, navigation/material engines or diagnostic components. Audited rendered route/component typography and spacing roles: ordinary body and helper strings repeatedly use literal 11–14pt sizes despite excessive surrounding margins; page headers, cards and rows use unrelated spacing numbers (5, 6, 10, 12, 13, 16, 20, 24) and varied per-screen inline styling. Examples include Library 74pt category rows with 12pt counts and a duplicate "Your Library" intro; food result 12pt subtitles with very pale low-contrast light colors; shared form labels 13pt; Metric detail/Simulator small helper text; secondary settings helper text 13pt. Some tightly-packed graph/calendar/nav/data labels rightly need a smaller optical treatment; indiscriminately enlarging every value would cause clipping or visual drift.

This audit found a **semantic ownership and density issue**, not a reason to restyle product branding, navigation, art, header animation, or sheet geometry. Fonts/spacing now receive canonical roles in `src/ui/tokens.ts` and cross-screen consumer migration. The migration converts static direct font-size declarations in 15 content-bearing app routes and 24 rendered UI owners to shared tokens, and common 4pt rhythm literals to existing spacing tokens. No domain schema, provider, dependency or native navigation change.

## Approved standards

| Role | Token | pt |
| --- | --- | ---: |
| Standard reading text | `typography.body` | 17 |
| Supporting text | `typography.secondary` | 15 |
| Captions | `typography.caption` | 14 |
| Section heading | `typography.section` | 20 |
| Secondary page title | `typography.page` | 25 |
| Large numerics | `typography.metric/hero` | 27 / 28 |
| Space-constrained data | `typography.data/micro` | 13 / 12 |
| Bottom navigation | `typography.nav` | 11.5 |

`spacing` preserves the four-point rhythm (4, 8, 12, 16, 20, 24, 32) and provides `rowInset=12`, `cardInset=16`, `sectionGap=20`, `pageGap=24`. `density.listRow=60` / `controlRow=48` are role-based minimums, not fixed clipping heights. Default React Native dynamic text scaling is not switched off. Some specialized optical 2/3/5/6/9/10/13px offsets remain intentionally local for geometry, graphs, labels or edge rims; those are not interchangeable with reading text spacing.

## Implemented coverage and preserved behavior

**15 routes:** About, Appearance, Food Log, Index/Welcome, Insights, Library, Library category, Manual Food, Metric, Onboarding, Profile, Resources, Settings, Simulator, Today. Goals/Pages use the migrated shared secondary-page/form primitives; layout and native glass pilot own no ordinary independent type hierarchy.

**24 shared rendered owners:** CameraCapture, DayCarousel, FoodDetailsSheet, FoodResultContent, FormDropdowns, FullscreenCamera, GlassSurface, GoalWeekSheet, LoggingModal, MealDestinationSheet, MealSection, MetricTile, ModalPresentation, MoreSheet, NutritionFacts, PageHeader, PeriodNavPill, PersonalLibraryEditor, ProjectionPathChart, SettingsPage, Shell, VoiceRecorderModal, WidgetManager, kit.

Library intro removed; repeated list rows consume `density.listRow`, card inset and readable text. The curated-food subtitle now uses `colors.muted` consistently rather than hardcoded pale text. Approved Library navigation, icons, page transitions, fixed/floating modal semantics, user templates and underlying nutrition state are unchanged. **A centered empty-state illustration/CTA redesign is separate and is not claimed complete here.**

## Verification / limitations

Added `tests/app/globalTypographySpacingContract.test.ts` for scale, exact migration coverage, forbidden literal size reintroduction, compact-role exceptions and Library behavior. Updated old tests that depended on replaced literal field labels/spacing or pale subtitle color. Source checks and Vercel TypeScript/lint/export are distinct from device/browser visual verification. Explicitly pending: Dynamic Type at enlarged native settings, accessible text truncation, tablet/desktop/PWA spacing, iOS/Android modal-content overflow, real screenshot review, and remaining historical native interaction checks. Do not silently call these passed.
