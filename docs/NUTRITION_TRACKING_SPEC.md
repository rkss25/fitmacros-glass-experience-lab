# fitmacros — nutrition tracking specification

**Decision date:** 19 October 2026  
**Status:** **Approved scope** — 37 nutritional metrics (catalog only); implementation has **not** been authorized or verified.  
**Authority:** Explicit user approval of the 37-metric list in the current design discussion. This document does **not** reinstate any older Lab features, source code, targets, or plans.

**Presentation authority:** The [Production Logic Reuse & New UX Policy](PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md) is locked. Current production Food Log, Nutrition Facts and Insights visual designs are **not reused**. Correct 37-metric normalization, data integrity and domain algorithms may be selectively adapted, but UI/UX must follow new Lab decisions.

## 1. Purpose and boundaries

fitmacros will track a focused but substantial catalog of nutrition information commonly useful for general health and available in food databases. It is **not** limited to what appears on packaged nutrition labels, and it does **not** attempt to track every micronutrient in USDA or other databases.

- **Catalog:** 37 individually named nutrition metrics across 6 families. See the precise canonical keys, units, and definitions below.
- **Normal Food Log emphasis:** calories and protein/carbs/fat. The more detailed values belong in Nutrition Facts and relevant Insights views; exact layouts have not been approved.
- **Nutrition data provenance:** values may be present, explicitly zero, or unknown. Never invent nutrient quantities to fill blanks.
- **Health integrations:** The [approved Burn-only health specification](HEALTH_INTEGRATION_SPEC.md) allows **read-only** imports of steps, workouts and their duration, active energy burned, and body weight. Health nutrition import/export is **outside the approved scope**. Do not conflate dietary calories with active energy burned.
- **Onboarding and targets:** The [canonical onboarding/goal specification](ONBOARDING_AND_GOAL_MANAGEMENT_SPEC.md) defines the required fields, recommended core calories/macros, manual overrides and date-effective historical target rules. No new micronutrient targets are implied by that document.
- **Future expansion:** adding nutrients requires a new decision and a deliberate catalog/version update. A data source exposing additional fields does **not** silently enlarge the product's supported catalog.

## 2. Approved catalog — exactly 37 metrics

**Unit convention:** The units below are **proposed normalized representation units for future implementation**, not a newly approved UI formatting or conversion specification. Preserve original source units and definitions; convert only when the source provides sufficient information. Use `kcal`, `g`, `mg`, `µg`, and `mL` as labeled. A nutritional **Calorie** means a kilocalorie (`kcal`). IDs are proposed stable identifiers to avoid label drift in implementation.

### 2.1 Core energy and macronutrients — 4

| ID | Display label | Unit | Interpretation |
|---|---|---|---|
| `calories` | Calories | kcal | Dietary energy from the food/meal, distinct from energy burned |
| `protein` | Protein | g | Total protein |
| `carbohydrates` | Carbohydrates | g | Total carbohydrate, as defined by the specific source |
| `total_fat` | Total Fat | g | Total fat |

### 2.2 Carbohydrate details — 5

| ID | Display label | Unit | Interpretation |
|---|---|---|---|
| `fiber` | Fiber | g | Dietary fiber |
| `total_sugars` | Total Sugars | g | Total sugars |
| `added_sugars` | Added Sugars | g | Sugars added during preparation/manufacture |
| `sugar_alcohols` | Sugar Alcohols | g | Polyols/sugar alcohols |
| `net_carbs` | Net Carbs | g | Source-reported value or a clearly marked calculated value using a separately approved definition |

**Net carbs caveat:** It is not a universally standardized food-label field; different providers/regions use different carbohydrate definitions. No universal `carbs - fiber - sugar alcohols` formula is approved here. Never infer net carbs from partial data or silently mix incompatible carbohydrate conventions.

### 2.3 Fat details — 5

| ID | Display label | Unit | Interpretation |
|---|---|---|---|
| `saturated_fat` | Saturated Fat | g | Saturated fatty acids |
| `trans_fat` | Trans Fat | g | Trans fatty acids |
| `monounsaturated_fat` | Monounsaturated Fat | g | Monounsaturated fatty acids |
| `polyunsaturated_fat` | Polyunsaturated Fat | g | Polyunsaturated fatty acids |
| `cholesterol` | Cholesterol | mg | Dietary cholesterol (not a fatty-acid subtype) |

### 2.4 Other dietary metrics — 3

| ID | Display label | Unit | Interpretation |
|---|---|---|---|
| `water` | Water | mL | Water/hydration quantity; exact handling of food moisture versus recorded water-intake events requires a later decision |
| `caffeine` | Caffeine | mg | Caffeine content |
| `alcohol` | Alcohol | g | Ethanol/alcohol content, not alcohol beverage volume |

### 2.5 Vitamins — 11

| ID | Display label | Unit | Representation considerations |
|---|---|---|---|
| `vitamin_a` | Vitamin A | µg RAE | Retinol activity equivalents; don't treat generic IU/µg as equivalent without form-specific context |
| `vitamin_c` | Vitamin C | mg | Ascorbic acid/vitamin C as supplied |
| `vitamin_d` | Vitamin D | µg | Conversion from IU is possible when identity is known; retain provenance |
| `vitamin_e` | Vitamin E | mg | Prefer alpha-tocopherol equivalent where supported; do not equate all tocopherol forms silently |
| `vitamin_k` | Vitamin K | µg | Total vitamin K where source supports it |
| `vitamin_b1` | Vitamin B1 (Thiamin) | mg | Thiamin |
| `vitamin_b2` | Vitamin B2 (Riboflavin) | mg | Riboflavin |
| `vitamin_b3` | Vitamin B3 (Niacin) | mg NE | Niacin equivalents need source-specific conversion data |
| `vitamin_b6` | Vitamin B6 | mg | Total vitamin B6 |
| `vitamin_b9` | Vitamin B9 (Folate) | µg DFE | Dietary folate equivalents; distinguish food folate from added folic acid |
| `vitamin_b12` | Vitamin B12 | µg | Cobalamin/vitamin B12 |

B5 (pantothenic acid) and B7 (biotin) are **not in this approved 37-metric version**. Their omission should not be silently filled by an implementation agent.

### 2.6 Minerals — 9

| ID | Display label | Unit |
|---|---|---|
| `calcium` | Calcium | mg |
| `iron` | Iron | mg |
| `magnesium` | Magnesium | mg |
| `potassium` | Potassium | mg |
| `sodium` | Sodium | mg |
| `zinc` | Zinc | mg |
| `phosphorus` | Phosphorus | mg |
| `selenium` | Selenium | µg |
| `copper` | Copper | mg |

**Catalog count check:** Core **4** + Carbohydrate details **5** + Fat details **5** + Other dietary **3** + Vitamins **11** + Minerals **9** = **37**.

## 3. Data integrity rules

These requirements protect the agreed tracking purpose. They are design/data rules, not claims that code already implements them.

1. **Unknown ≠ zero.** Store absent or unverified nutrient quantities as unknown/null. Zero is valid only when explicitly supported by the source or a user's verified entry. Never silently convert missing into 0.
2. **Preserve the measurement basis.** Keep enough metadata to distinguish per 100 g, per 100 mL, per serving, and user-logged quantity, including serving unit and weight/volume conversion when known. Don't scale quantities using an invented serving conversion.
3. **Preserve provenance.** Keep the original data source/provider, source food or entry identifier when available, source nutrient unit/definition, timestamp or version, and whether a value was imported, calculated, or manually corrected.
4. **Keep user corrections intact.** Imported refreshes or AI estimates must not overwrite explicit user-entered nutrition corrections without an approved conflict policy.
5. **Handle equivalent units carefully.** Normalize `g`/`mg`/`µg`/`mL`/`kcal` only when dimensional meaning is clear. Vitamin A (RAE), B3 (NE), B9 (DFE), vitamin E forms, and net carbohydrate calculations require additional semantic evidence, not just a unit multiplier.
6. **Avoid contradictory totals.** Food rows, meal totals, daily totals, and Insights must all use the same dated food-entry data and quantity basis; don't create a separate visual-calculation path.
7. **Do not mask partial nutrient coverage.** A known-value sum for a day is **partial** when some logged foods have missing values for that metric. Expose coverage/unknown status instead of presenting the result as a complete daily consumption amount.
8. **Do not invent nutrient targets.** The catalog approves **measurement tracking**, not micronutrient goals, upper limits, deficiency conclusions, adequacy scores, or individualized medical advice. Core calories/macros may compare to **genuinely established** user targets once those are defined elsewhere.
9. **Respect source variability.** Common nutrients are not guaranteed for every branded or generic food; a source's extra nutrients should not be silently promoted into this catalog.
10. **Keep historical consistency.** Edits to a dated food entry should update the same day's aggregates; never mutate historical intake just because upstream source nutritional data changes without an approved update policy.

## 4. Presentation and icon implications — no artwork approved

- **Everyday Food Log:** prioritize Calories, Protein, Carbohydrates, Total Fat. All other approved metrics are accessible through detailed nutrition and selectively in Insights; exact widget composition remains unapproved.
- **Insights:** support display of approved metrics, with availability and missing-value coverage shown honestly. The existence of 37 tracking metrics does **not** imply 37 separate icon designs.
- **Icon direction from the user's prior approvals:** navigation and common actions may use **Lucide**; presentation icons are **original fitmacros branding**. Group related nutrients using shared icon families (e.g., vitamins, minerals, sugar-related values, fat subtypes), with consistent micronutrient color. Specific symbols, colors, and artwork are not yet designed or accepted.
- **Energy distinction:** dietary Calories here are **energy consumed**. Activity/Burn is a separate data domain and must not inherit nutritional totals or their units without explicit definition.

## 5. Decisions deliberately not made in this specification

- The exact Food Log / Insights design and which of these metrics appear on each card or chart.
- Micronutrient reference targets, daily values, notifications, health interpretation, and whether to add any extra nutrients.
- Net-carb formula or rules for presenting source-reported versus calculated net carbs.
- Food-moisture-derived water versus explicit hydration logging rules.
- Source priority, confidence rules, data-provider contracts, rounding/precision, user-facing unit switches, and syncing details.
- The five approved Apple HealthKit / Android Health Connect **Burn inputs and corresponding read permissions are documented separately** in [HEALTH_INTEGRATION_SPEC.md](HEALTH_INTEGRATION_SPEC.md). Burn calibration algorithms, source priority, sync/retention, and native implementation remain undecided. Health nutrition data exchange is excluded.

## 6. Acceptance for future authorized implementation

Implementation should not begin as a side effect of this documentation. When explicitly authorized, verify:

- Exactly 37 known catalog IDs across the six categories; no phantom B5/B7 or other added nutrients.
- Correct units and meanings, safe conversion behavior, distinct unknown/zero states, and provenance.
- Accurate food quantity adjustments, consistent dated totals, and truthful partial coverage.
- Functional visibility of dietary data without forcing 37 items into everyday Food Log.
- Accessibility and the common approved UI structure on browser, PWA, iOS, and Android.
- Independent review/test evidence before describing a feature as implemented or complete.

**Current status: approved catalog + documentation only; no application code or art has been built.**
