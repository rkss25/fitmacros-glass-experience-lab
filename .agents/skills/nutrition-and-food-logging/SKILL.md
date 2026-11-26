---
name: nutrition-and-food-logging
description: "Use for manual search/add/edit/delete log, barcode and explicit AI-assisted capture flows."
---

> **CONFIRMATION AND FULL-ROW FEEDBACK CORRECTIVE — 25 NOV 2026 (SOURCE; DEVICE QA OPEN).** Ordinary Widget Manager add/remove/reorder feedback shares `GroupedPressHighlight` (full row) with the existing matte grouped menu rows; native drag handles, edit mode, pinned prefix and reorder operations are unchanged. `InsetPressHighlight` remains for contextual menus only. Confirm Food now uses the existing `FixedModal` X/Check chrome from LoggingProvider, not a routed review header or separate discard renderer. Search/suggestions remain underneath; close returns to the originating browse state, dirty discard uses the existing sheet, successful save navigates after native dismissal. Review presentation waits for camera and voice dismissal. A valid unchanged new food can still be confirmed. Copy Food/Meal/All and Move Food/Meal use MealDestinationSheet; Copy Day uses CopyDaySheet. Both reuse LogTaskTotal grouped summary, DateSelectionField and MealChoiceField grouped rows, exact source snapshots and shared FoodNutrientSections, with all 37 nutrient values. Single source portions are read-only; composition uses saved references only. Multi-entry totals represent the selected source set, not a multiplied destination total; expandable source food list retained. Copy supports multiple dates/categories; Move single destination; Copy Day preserves each source meal and available-meal filtering. Multiple dates use existing floating calendar Check to commit draft; date X discards draft. Native menu options use uniform toggles, multi keeps menu open. Existing copy/move domain functions, persistence and submission gates unchanged. Supersedes old inline bulk calendar/outlined preview/full-page Confirm Food/inset Widget Manager instructions. No global presenter, camera, voice, search layout, dependency or theme changes. Native Release build, actual menu highlight, date popover and camera/voice-to-review transitions remain NOT TESTED. [Scope and evidence](../../../docs/FOOD_DETAILS_AND_WIDGET_GROUPS_2026_11_25.md).


> **25 NOV 2026 — FOOD DETAILS TWO-ROW PORTION AND LEGIBILITY CORRECTIVE (SOURCE; DEVICE QA OPEN).** Supersedes prior one-row portion/floating labels and outside-summary metadata placement. Keep existing FoodEntryContent; place Source (muted left) and existing Favorite text action (right) inside the same selected-item ListGroup, below the item summary. The shared 54pt manager rows present Date, Category, Weight (g) / Weight (ml), then Serving. Equal 148×44pt outlined numeric pills align right, labels remain in their rows, count stepper and direct numeric entry unchanged. Retain helper below group. Grouped date disclosure and category trigger are neutral, not accent. Native Category Menu uses identical Toggle option anatomy and system selection state for every option (one selected only, selecting current option cannot deselect it), not a selected-only image; other native picker paths unchanged. Shared manager value role is 16pt regular, muted for read-only values, dates/categories and ingredient quantities; editable numbers use normal ink. Existing labels, section rhythm, search/Widget Manager geometry, glass Check action, independent portion math, USDA normalization, saved data and composition are preserved. No dependency changes. Actual iPhone alignment, Dynamic Type, native menu rendering and Release build remain unverified. [Evidence and scope](../../../docs/FOOD_DETAILS_AND_WIDGET_GROUPS_2026_11_25.md).


> **25 NOV 2026 — FOOD DETAILS CORRECTIVE (supersedes reciprocal portion and oversized rows).** Reuse Widget Manager's shared 54pt manager row geometry; preserve general search/page list rows. Grouped native Category value is muted, one line. Portion row holds two independent pills (Serving 0.25 step/minimum, Weight/Volume per serving), total = count × per-serving amount; preserve USDA per100 and composition reference. Optional saved portion pair, legacy 1 × actual amount. Muted helper below group; source below summary wrapper; standard Favorite text action above at right. Confirm Food uses existing solid-accent GlassControl and shared check glyph. Preserve all three shared details consumers, other modal and search behavior. Exact domain blob passed 20 focused checks; full app/Metro/Xcode/device QA open. See [corrective requirements and evidence](../../../docs/FOOD_DETAILS_AND_WIDGET_GROUPS_2026_11_25.md).


> **25 NOV 2026 — CANONICAL FOOD DETAILS / ALWAYS-OPEN WIDGET MANAGER (SOURCE CANDIDATE; DEVICE QA OPEN).** Confirm Food, logged Edit Food and standalone food search reuse `FoodDetailsContent`, existing `FoodEntryContent`, shared menu rows and `ManagerSectionHeading`. One compact outlined pill row has centered floating Serving / Weight (g) or Volume (ml) labels, editable quantities, blue quarter-serving stepper (0.25 minimum on serving controls; precise positive measured amounts retained for small/historical portions), validated density and live totals. Ingredients hides empty composition, shows three initially, allows Show All and meal recipe expansion; new log composition/reference amounts are optional snapshots, not inferred for legacy logs. Shared nutrient groups: Core Nutrition (Calories, Protein, Carbohydrates, Total Fat, Water), Carbohydrates, Fats, Sugar, Vitamins, Minerals, Others; all 37 muted values visible and core circular glyphs. Both Widget Manager paths remove section collapse state/summaries and retain native reorder, pinned rows, add/remove and persistence. Unrelated nutrient totals, camera, theme, charts, global curvature and native presenters unchanged. Juice/Height tracking, bulk curation, recipe yield and component editing remain separate. Five focused domain tests passed; full app and iPhone QA remain open. See [implementation and evidence](../../../docs/FOOD_DETAILS_AND_WIDGET_GROUPS_2026_11_25.md).


> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** Read `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md`. The current app target is iOS only: preserve all Expo/RN data, navigation, logic, persistence and native dependencies; render approved UI with genuine SwiftUI/UIKit. Android/web/PWA fallback UI and web release instructions in historical `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` are superseded. Use one canonical component per semantic role; the general calendar, Logs week, DOB wheel, contextual/bottom glass/fixed non-glass modal variants and glass Check/Today are intentionally distinct. Do not make page-level copies, custom parallel glass springs or unsupported native module assumptions. Record source verification, Pods, Xcode, iPhone install/QA and user approval separately.

## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical nutrition-and-food-logging skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for manual search/add/edit/delete log, barcode and explicit AI-assisted capture flows.

## Prerequisites
Read exact 37-metric catalog, storage/lookup policy and meal-event category decision.

## Procedure
1. Use one nutrient inventory and per-log snapshot with provenance; store unknown as null and known zero as zero.
2. Food search: curated on-device USDA then shared curated online index; never Gemini or OFF general search.
3. Barcode: decode, local identifier index, shared indexed lookup, live OFF miss, manual entry.
4. Photo/text/voice call AI only after explicit mode selection; meal category is selected on logging event.
5. Test manual CRUD, duplicate/offline replay, portion edits, optimistic pending/error and date history.

## Output
Typed food view models, query routes, snapshots and full CRUD test matrix.

## Acceptance
37 metrics stay intact; routing boundaries enforced; no phantom successful log.

## Recovery
Replay fixture, inspect provenance and sync queue, roll back unsafe write.

## Anti-pattern
No generative barcode guesses, invented micronutrients, or UI recomputing Brain.

## Example
Offline lunch logging displays pending sync and retains the nutrient snapshot on retry.


## Curated Library CL-0A (26 November 2026)
Read [CL-0A](../../../docs/CURATED_LIBRARY_CL0A_2026_11_26.md). Preserve 37 keys, source-defined units, unknown vs zero, independent serving/weight, verified density and immutable historical snapshots. No new nutrients or Food Details redesign.

## CL-0B dictionary and compatibility (26 November 2026)
Read [runtime/search](../../../docs/CURATED_LIBRARY_CL0B_RUNTIME_AND_SEARCH_2026_11_26.md). USDA 1085 is NLEA fat, not sugar alcohols. Use source-specific energy/total-sugar definitions and DFE, preserve LOQ and unknowns. Keep approved default evidence separate from per100 and preserve historical snapshots.

## CL-1A (26 November 2026)
CL-1 candidate requires source-backed mass or verified volume conversion; explicit fractions/multiples of source gram portions are documented curator defaults, not USDA serving claims. Keep source precision and all 37 nullable values. See [CL-1A](../../../docs/CURATED_LIBRARY_CL1A_2026_11_26.md).

## CL-1A source portion and liquid density evidence
Explicit published source amounts may be fractional or multiple. Preserve the published total gram weight and exact source portion ID. For liquids, derive an estimate from the same source record's mass and explicit volume using documented SI/NIST conversion; retain the density evidence, distinguish metric defaults from source amounts, and preserve per100g and internal mL. See [CL-1A](../../../docs/CURATED_LIBRARY_CL1A_2026_11_26.md).

## CL-1B (26 November 2026)
Preserve earlier 125 complete Food summaries exactly. Use verified source quantities, mass and same-record volume estimates; documented US teaspoon conversion (4.93 mL) and exact one-tbsp serving label permitted. Raw is preparation metadata, not consumption advice. Do not fabricate missing values. See [CL-1B](../../../docs/CURATED_LIBRARY_CL1B_2026_11_26.md).

## CL-1C (26 November 2026)
Compile historical compatibility from actual original decoder and verified packed source, never recompute old diary entries. Explicit old/new pilot ID collision requires version-aware lookup in future user migration. Preserve existing 37 fields and source-backed portion/density, no automatic source merges. See [CL-1C](../../../docs/CURATED_LIBRARY_CL1C_2026_11_26.md).

## CL-1D (26 November 2026)
CL-1D holds incompatible CoFID nutrient definitions and per100ml values; retain Tr/N/blank as unknown, zero as reported zero. Specific gravity is not a portion, no guessed defaults. Exact 687 prior Food summaries and 12,688 historical definitions protected by checksum; do not change user snapshots. See [CL-1D](../../../docs/CURATED_LIBRARY_CL1D_2026_11_26.md).

## CL-1D verified Canadian source (26 November 2026)
CNF 2026 user-defined type 6 measure weights are direct grams, not legacy conversion factors. Preserve per100g edible values unchanged, derive volume only from exact published volume/mass pairs, and retain nulls. Preserve 687 prior Foods and historical definitions.
