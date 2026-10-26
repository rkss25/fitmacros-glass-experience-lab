# 26 October 2026 — Interaction Corrective Audit and Evidence Ledger

**Repository:** rkss25/fitmacros-glass-experience-lab, main
**Pinned source SHA:** 7ee0bda3a9ee21bf2256e4cc30c0766efe02dc14
**Pinned tree:** 7eb25e9e631d4fa98c8f2a062d09f9467bee675c
**Workflow:** A, detached Git-object candidate, guarded non-force single main publication
**Authority:** user-approved 18-group ticket and docs/APPROVED_INTERACTION_RESET_2026-10-26.md.
**Protected:** fitmacros-prod entirely; native integrations, data/persistence/domain, bottom navigation, resting cards/modals, reflective rim paths, typography, charts, date carousel, modal entrance.
**Evidence:** SOURCE REVIEWED unless accompanied by real executed-test results. Vercel READY and visual approval are NOT interchangeable.

## Symptom → confirmed source cause → shared correction

1. **Fluctuating dropdown/More highlights.** A single MatteAction material plane was already in place, but selected-option colors were recalculated while the animated press was still releasing, because useMattePress dispatched callbacks at the minimum pressed dwell rather than at the end of its 190ms release. Worse, a second rapid interaction cancelled the first scheduled action. Repair callback scheduling in the canonical hook with MatteAction-only opt-in for selected dropdown and action-menu rows; direct widget and logged-food presses preserve their prior action timing. Retain MatteAction's single animated backgroundColor plane, keep menu rows momentary and dropdown selection distinct and durable. No new overlay or generic pressed fill.
2. **Square Widget Manager highlight.** ReorderRow animated a backgroundColor on an unrounded Animated.View and calculated translation using a fixed `(from-index)*62`. Repair same owner by rounding/clipping its moving row surface and using measured per-row height; translated displaced row never receives highlight. Add/Remove headers keep prior roles.
3. **Gray instead of luminous glass.** The shared pressOverlayFill was `rgba(66,75,86,.15)` in light theme, directly dimming GlassSurface's fallback, and the solidAccent variant omitted optical shine. Replace only the pressed token with white translucent material illumination (light .42, dark .18), enable shine for solid-accent fallback. Preserve native iOS GlassView branch, resting fills, web blur/halo and six-path specular rim, as well as Shell's already-specialized local shine and pill-scale owner.
4. **Weak/inconsistent flat utility icon motion.** FlatIconAction mapped the shared 1.13 scale down to 1.07; MealSection's anchored ellipsis duplicated that interpolation; food search / Library clear X used MatteAction with NO grow; metric period tabs had a separate extraneous 1.045 scale. One useFlatIconMotion hook now controls a restrained 1.18 glyph peak; anchored ellipsis reuses it, both clear-X consumers migrate, and period tabs retain ONLY existing selector glide. Flat utility actions preserve the visible dwell and grow/return start before running; the shared usePressPop opt-in queue prevents rapid taps from cancelling previously scheduled actions. The default usePressPop behavior remains unchanged for protected bottom navigation.

## Interaction-role source compliance ledger

| Group | Canonical owner / inspected consumers | Correction / disposition |
| --- | --- | --- |
| 1 Goals/Insights widgets | MetricTile, useMattePress | Existing row-local widget darkening retained; timing owner updated. |
| 2 Logged food entries | MealSection FoodEntryRow, useMattePress | Existing individual row and long-hold retained; no extra overlay. |
| 3 Action-menu rows | MealSection MenuAction, MoreSheet, MatteAction | Existing explicit darken in one surface; hook defers action until fade settles. |
| 4 Neutral confirmations | ModalPresentation, app/today, app/food-log, mattePaint | Existing explicit lighten retained; destructive text red. |
| 5 Persistent chips/filters/themes | kit, app/appearance, app/food-log, app/library, LoggingModal | No new transient fill; selection retained. |
| 6 Text-only actions | app/profile, PageHeader, app/metric, app/insights, MealSection, LoggingModal | No new background feedback; existing text semantics retained. |
| 7A True glass controls | GlassSurface, GlassControl, Shell localized header, CameraCapture, VoiceRecorderModal | Fallback optical token corrected; solidAccent fallback included; native iOS system glass retained. |
| 7B Flat utility icons | FlatIconAction, MealSection ellipsis, PeriodNavPill, FormDropdowns, MealDestinationSheet, WidgetManager, app/library, app/food-log | Canonical 1.18 growth; two search clear consumers migrated; meal ellipsis shared owner. |
| 7C Disclosure chevrons | Disclosure, SectionHeader/MealSection/NutritionFacts | Rotation-only, no glyph tap growth added. |
| 7D Decorative row icons | MoreSheet, Library, food results, food entries | Child icons remain passive, parent row owns permitted darken. |
| 8 Dropdown triggers/options/container | FormDropdowns, MealDestinationSheet, FloatingModal | Triggers/popup unchanged, option MatteAction darken; selection callback settles after release. |
| 9 Legacy filled actions | kit, CameraCapture permission, FullscreenCamera lookup, LoggingModal save | Functional legacy behavior preserved; no unapproved redesign. |
| 10 Search/Library/logging results | app/food-log, app/library, LoggingModal | Existing explicit individual darkening retained. |
| 11 Widget Manager | WidgetManager ReorderRow, FlatIconAction, Disclosure | Measured FLIP and rounded moving highlight; icons have no fill; Add retains none; fixed metrics stay locked. |
| 12 Expandable headers | WidgetManager, NutritionFacts, MealSection | No new pressed fill, disclosure motion retained. |
| 13 Text/search fields | app/library, app/food-log, LoggingModal, FormDropdowns | Input focus unchanged; clear X converted to flat icon motion. |
| 14 Modal materials and backdrop | ModalPresentation, GlassSurface, FullscreenCamera | No pressed fill added; existing opening/closing/drag remain untouched. |
| 15 Camera | CameraCapture, FullscreenCamera, GlassControl | Glass controls receive corrected optical behavior; shutter/capture callbacks unchanged. |
| 16 Voice | VoiceRecorderModal, LoggingModal | Existing X upper left, Retry upper right, glass Continue retained; solidAccent optical response now enabled. |
| 17 Date/period/chart selectors | DayCarousel, PeriodNavPill, app/metric, TrendChart | Existing selector behaviors unchanged; unsupported extra period-tab press scale removed. |
| 18 Insights defaults/empty state | app/insights, widgetPresets | Streak/Calories mandatory; obsolete empty state remains removed. |

## Ownership and bounded changes

**Motion/material primitives:** `src/ui/useMattePress.ts`, `src/ui/usePressPop.ts` (opt-in queue; default unchanged), `src/ui/tokens.ts`, `src/ui/GlassSurface.tsx`, `src/ui/FlatIconAction.tsx`, `src/ui/WidgetManager.tsx`.

**Migrated consumers:** `src/ui/MealSection.tsx`, `app/food-log.tsx`, `app/library.tsx`, `app/metric.tsx`. Other inspected consumers retain the approved behavior through these owners.

**Tests:** Existing `interactionConsistencyContract.test.ts` and `matteActionContract.test.ts` update obsolete token/amplitude assertions. New `approvedTouchOwners.test.ts` challenges negative and positive source invariants. New `approved-interactions.spec.ts` samples real browser pressed frames and transition results; it must be actually executed before any BROWSER VERIFIED claim.

**Hardening:** `docs/APPROVED_INTERACTION_RESET_2026-10-26.md`, `docs/QUALITY_GATES.md`, and applicable `.agents/skills/liquid-glass` and visual QA skill updated. The historical RH-A reports remain evidence only.

## Real validation versus untested gates

- GitHub main/tree and historical Vercel READY were independently confirmed before implementation.
- Read exact complete affected sources from pinned SHA and reviewed direct callsites throughout app and src/ui; confirmed 18-role classifications and limited file list.
- Source-level checks should be run against actual candidate blobs and candidate diff; results must be recorded separately.
- **No npm executable tests, TypeScript, ESLint, data guard, governance command, web export, Playwright, native iOS or Android tests may be marked PASSED unless they truly run.**
- Browser visual checks required after deploy: selected/unselected options, rapid More commands, widget rapid reorders (including first-frame and displaced row), neutral confirmations light/dark, glass pressed/release optical state, flat icon growth, Camera/Voice, modal motion, untouched bottom nav, console/a11y.
- Native visual and reduced-motion gates remain pending until real supported environments execute them.
- USER VISUAL APPROVAL remains pending until the user explicitly accepts the corrected controls.

## Follow-up evidence: screen recording regression, October 26 (supersedes prior closure claim)
The user-provided 63-second iOS Safari video demonstrates FAILED visual behavior on the previous READY deployment `05c5258e7bfe9000ccfdee1e734abc4d881888d4`: repeated Copy Breakfast multi-select toggles retain/change incompatible gray row highlights, More rows exhibit unnecessarily prolonged press feedback, and Widget Manager reordering visually overlays two labels (especially around 43–45 seconds). The earlier correction which deliberately queued option callbacks for an extra 190ms is **not accepted** and must not be reintroduced.

Source root causes confirmed: (1) `mattePaint(kind='selection', feedback='darken')` made rest/pressed colors depend on `selected`, reinterpreting pressed shades while the check/selection changed; (2) `MatteAction` and `useMattePress` delayed menu callbacks beyond release, leaving feedback visibly lingering; (3) `ReorderRow` interpolated its background from transparent, allowing displaced labels to show through the moving row during FLIP crossing. Shared corrective scope: `src/ui/tokens.ts`, `MatteAction.tsx`, `useMattePress.ts`, and `WidgetManager.tsx`. The prior 18-group ledger remains otherwise valid. Updated source assertions and real Playwright cases target these visible manifestations. Browser/native/user acceptance is still PENDING until executed or explicitly approved; READY alone does not close the issue.
