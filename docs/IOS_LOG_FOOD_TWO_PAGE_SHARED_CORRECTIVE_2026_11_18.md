# 18 November 2026 — Log Food two-page shared-first corrective

**Pinned GitHub base:** `67aea1c8b7dc0d7f2d9743da091638bfa40a9a47`  
**Scope:** Native iOS-only fitmacros Glass Lab. User authorized the remaining 18 Nov strict handoff while installing the separately published compact Go to Date wheel. This document is implementation/source evidence, NOT a claim of real iPhone visual acceptance.

## Verified starting-state defects

The one shared `LoggingModal.tsx` rendered six suggestion chips then two source-selector tabs with a flat 24-item search list. Its dirty Boolean (`screen==='review'||query.trim().length>0||screen==='search'`) prompted "Discard changes?" for search text, navigation and browsing even without edits. Logs food rows had a separate quantity line before the nutrient strip. Search results used a separate compact food presentation. The Log Food dock inherited content-width gutters, while a delayed opacity reveal in `BottomTaskDockTransition.tsx` competed with the native Search-role tab presentation. No true persisted favorite source existed in DemoState. The iPhone rendering of the dock and all gestures is not verified.

## Canonical ownership / consumers

| Responsibility | Canonical owner and consumers |
| --- | --- |
| Search tab, navigation and retained logging state | `app/(main)/_layout.ios.tsx` (unchanged native Search-role Plus), `LogFoodScreen.tsx` shared by `/log` + `/log-entry`, `LoggingModal.tsx` |
| Favorites and source-aware list model | `DemoState.favoriteFoodIds` / `DemoProvider.toggleFavoriteFood`; `src/domain/logFoodDiscovery.ts`; actual `state.entries`, `state.userFoods`, `state.userCollections` and reference `foodCatalog` |
| Existing Logs food-row touch/hold/card | `MealSection.tsx`; unchanged parent press/NativeMealActionMenu semantics |
| Canonical compact food-row contents | Minimal shared extraction `FoodEntryContent.tsx` from `MealSection`, reused through `FoodResultContent.tsx` and `LogTaskSummary.tsx` |
| Original nutrient metrics and blue Weight wrapper | `NutrientIcons.NutrientStrip` opt-in leading single-line mode, original `MetricGlyph` Weight and `metricColor('weight')` / `colors.micro` |
| Native keyboard/safe-area/transition | `taskDockGeometry.ts`, `BottomTaskDockTransition.tsx` (now plain mounting wrapper), existing `Shell.tsx` and one `NativeTabs.hidden` owner |
| Calendar, Logs week, DOB, Library headers, native menu icons | Unmodified, under their existing distinct owners |

## Two-page behavior

1. Page 1 "Log Food": **Favorites** (at most 4 explicitly saved food IDs), **Recents** (at most 4 genuine distinct most-recently logged records, excluding generated demo-history and initial seed fixtures, with original nutrient/portion snapshots), and **Search** (at most 4 actual suggestions). Search suggestion rows show only fixed-size stationary Search icon and horizontally scrollable name; no badges, subtitle, KPI or second search input. Rows for Favorites and Recents use shared compact FoodEntryContent and enter **review**, not immediate save. Empty state uses muted messaging, not dummy records.
2. Page 2 "Search or Ask": **Previously Logged 4 / Top Results 8 / Foods 4 / Recipes 4 / Meals 4**. Every Show More expands only its own section; grouping and search use the existing `searchFoods` ranking and original personal collection composition. No source-selector tabs and no duplicated user collection shape. Saved recipes and meals remain derived from their own actual ingredient definitions and are reviewed through the existing logging path. The deterministic 365-day demo history and built-in seed entries are deliberately ineligible for Recents/Previously Logged; they must not masquerade as a user's recent selections.
3. Persisted favorites are intentionally empty on first run, not filled with artificially "suggested" foods. To make them usable, each existing food-confirmation card has one modest Favorite/Unfavorite action; `favoriteFoodIds` is persisted and cleared when its custom food/collection is deleted. This action is immediate, not an unsaved logging draft. Its minor footprint on the confirmation card requires user review.
4. Manual Entry remains in Page 1 content flow after the three groups, NOT in a fixed empty spacer or new competing dock. **Exact final position remains user-reviewable**, as the strict handoff explicitly left it unlocked. Photo, gallery, barcode, microphone, local Ask, portion editor, category, camera dismissal, Save submission gate and route are maintained.

## Back, drafts and keyboard

- `logFoodBackTarget` and `reviewHasUnsavedChanges` are pure testable decisions. Browsing, a typed query, expanding sections and returning Page 2 → Page 1 **cannot** create discard warnings. Review without edits returns to the previous page. Only changes to a selected review item's actual quantity or meal category prompt "Discard changes?". Confirmed discard returns to its previous list rather than unexpectedly closing Log Food.
- One Quick Search/Ask field continues across both pages. No new native SearchBar, source tabs or route. The two existing Apple glass surfaces (+/Search/Mic/Ask and separate Scan/X) retain their actions.
- Dock horizontal inset is `spacing.screen + taskDockExtraSideInset`, where `taskDockExtraSideInset=spacing.md`; the same dimensions apply when focused. The proposed focused gap is 14pt. The existing `Shell` safe-area compensation is unchanged. The prior delayed opacity/idle animation is removed; the single native `NativeTabs.hidden` owner retains automatic search-tab hide behavior. **Actual keyboard gap, home-indicator clearance and first-frame stability need physical iPhone confirmation.** Do not add manual offsets/timers to mask a native navigation defect.

## Source and runtime evidence

| Verification gate | Status |
| --- | --- |
| Baseline SHA, AGENTS / active skills / owner and caller audit | SOURCE REVIEW |
| Scoped Git object comparison, one direct-main candidate, no unrelated layout changes | REQUIRES FINAL PUBLISH VERIFICATION |
| Pure list behavior, empty/nonempty favorites, recent snapshots, five section caps, draft-navigation and collection-composition tests | TESTS AUTHORED; EXECUTION PENDING |
| Static source contracts for shared row/one search input/native transition geometry | SOURCE CHECK ONLY |
| `npm install`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run validate` | NOT TESTED (no connected full repo/dependency runtime) |
| Expo native doctor / CocoaPods / Xcode / physical iPhone | NOT TESTED |
| Light/dark visual fidelity, one-line nutrient horizontal pan, long-name press-drag, VoiceOver, keyboard, touch, native Plus press-and-hold | NOT VERIFIED |
| Vercel build | RETIRED; Ignored Build Step remains intentionally enabled, never interpreted as native app success |
| Compact Go to Date wheel acceptance | SEPARATE published candidate; device review pending |

**Mandatory iPhone checks:** calendar remains compact and one-pill; check Page 1/2 order and exact default caps, all five Show More controls, Favorites/Recents selections and original quantities, long text drag with fixed icon, true food/recipe/meal nutrition, Back without false discard, edited portion and category discard, Manual Entry/photo/voice/barcode/save, rotation/keyboard/hardware input, light/dark, Reduce Motion and VoiceOver. Validate native Plus selection/hold accent and ensure no first-frame drop or white flash. Any discrepancy stays OPEN until observed and corrected by the shared owner.

No web/PWA/Android fallback work, native menu or calendar redesign, new dependency, alternate navigation or Vercel web build is authorized in this corrective.
