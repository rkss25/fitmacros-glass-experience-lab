---
name: nutrition-and-food-logging
description: "Use for manual search/add/edit/delete log, barcode and explicit AI-assisted capture flows."
---

Copy/Move: use compact deterministic-height FixedModal for calendar and top X/check; month weeks are 4/5/6 as needed. Meal choices belong to scalable anchored FloatingModal, not large persistent cards. Neutral flat selected surfaces, never translucent green. Copy multi-date × multi-meal, Move one target; unchanged logged nutrients and IDs.

> **2026-10-24 ACTIVE LAB CORRECTIONS:** See docs/OCT24_CONTROLLED_CORRECTIONS.md. This later bounded contract supersedes conflicting historical instructions. Implementation candidate requires user visual sign-off; do not infer approval from GitHub or Vercel status.

## MOST RECENT USER LOCK (23 OCT 2026) — SINGLE AUTHORITY
Before any UI, glass or meal-menu work read `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`. Replaces conflicting old shrink/vertical lift, neutral edge gradient and food spotlight/trash rules. Neutral fallback hairline is bright like approved solid-green reference, fading halfway around curved corners, with subtle halo; do not change GREEN accent drawing. Any quick touch must show minimum motion; whole header pill grows, ONLY tapped icon's background shines, icons scale and remain SHARP; entire bottom-nav capsule grows subtly until nearly touching independent + button, indicator glides/stretches. Matte cards/food entries softly dim, goal values enter smoothly on date change. Food entry hold uses one compact anchored Copy / Move / Delete menu; meal ellipsis uses Copy All / Move All / Delete All; no preview spotlight, row trash, or helper text. Move retains original IDs and nutrient snapshot, Copy leaves originals, Delete confirms. Period tracks and nav pill #FBFCFD; weekly goal detail FixedModal. Native iOS testing deferred, real system glass preserved. Workflow A guarded main in Lab only, no production writes. Older contradictory paragraphs below are HISTORICAL.

## NEWEST USER-AUTHORIZED VIDEO-REFERENCE UPDATE — 23 OCT 2026
ACTIVE: `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends previous glass lock. Fallback floating GLASS controls GROW, SHINE and spring back around CENTER; no vertical position lift, no global shrink. Genuine native iOS glass stays system-native; native iOS device validation deferred. Back hold reveals truthful known destination. Matte #FBFCFD cards dim on press; food entry long-hold focuses its snapshot with Edit/Delete; anchored menus expand and settle elastically. Metric period TRACK and date-range PeriodNavPill use same matte #FBFCFD card surface. Bottom nav 285ms glide is protected, highlighter subtly stretches while moving, but fill is FLAT except genuine iOS glass in motion. Solid GREEN rim is protected. Food Logs GoalWeekSheet is a read-only FixedModal, not floating over bottom nav. Older contrary "no scale" or "LATEST" instructions are historical. Workflow A guarded main in LAB only; native/user QA separate.

## PREVIOUS MATERIAL BASELINE — AMENDED BY VIDEO MOTION UPDATE
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

23 OCT 2026 — CURRENT FITMACROS RAW-FOOD / DEFAULT MEASUREMENT OVERRIDE:
Canonical curated RAW food records rank highest for generic name searches: Egg is first for egg/eggs. This ticket curates ONLY raw Egg as the initial pilot using VERIFIED existing USDA raw Egg per-100g nutrients. Define ONE fitmacros-owned defaultLogAmount (50 g for pilot Egg); weight(g) primary input, mL primary for liquids only when density or compatible nutrient basis is verified; optional quantityGrams shortcut only for countable curated foods. Nutrient source basis is NOT a serving size. No bias/uncertainty toggle, automatic S/M/L variants, bulk generated curated profiles or OFF/AI connections. New logging and Food Details must use the same conversion, preserve saved nutrient/gram/id snapshots and show an accurate 37-nutrient breakdown. Existing servingGrams remains deprecated compatibility. Do not disrupt native Liquid Glass, scroll concealment, modal taxonomy, date/nav/CRUD. Canonical docs/CURATED_RAW_INGREDIENT_PILOT_2026-10-23.md; Workflow A strict guarded direct-main only. Next phase is independent verified raw-ingredient curation AFTER this pilot.


23 OCT 2026 — ACTIVE AUTHORITATIVE MATERIAL + SERVING CONTRACT:
Previous scroll-gated blur under-concealed readable text. At real scroll overlap, enable fast progressive neutral concealment using masked 21px optical blur AND a strong neutral readability veil behind the title, continuously tapering before the content boundary; none at rest, never a sharp colored stripe. Fixed sheet confines the fade to its 68px header controls. Floating glass fallback gets short crisp upper/side specular reflections and extraordinarily subtle exterior popup shadow, not a full ring or solid-white card; native iOS system GlassView remains native. User approved compact Food Details: one numeric amount input, Quantity default / Weight (g) alternative; food documented servingGrams when actually present, otherwise explicit 100 g fallback (per100 nutrition does NOT equal documented serving), immutable snapshot basis saved with LogEntry; on mode switch preserve grams, on save preserve id/createdAt/nutrient provenance and date/meal. AI/OFF library integrations are NOT connected in this Lab; future use the same rule if implemented. See docs/GLASS_HEADER_FOOD_DETAILS_CORRECTIVE_2026-10-23.md. Preserve two-modal taxonomy, 285ms nav, week data, nutrition nulls, and WORKFLOW_A_STRICT_DIRECT_MAIN; report CI/device evidence honestly.


22 OCT 2026 — NEWEST PROTECTED GLASS LAB CORRECTIVE RULE (supersedes older conflicting text): FloatingModal never dims or globally blurs the screen; anchored menus reserve bottom navigation. FixedModal background dims immediately and ONLY the sheet slides; shared top fade/shrinking title and action slot Check/Share/none. Food Details is editable FixedModal preserving diary ID, food snapshot, servings/weight, meal dropdown, editable date and Check. Nutrient Totals is read-only FixedModal with Share, dropdown, 37 truthful nutrients and same white collapsible category cards. Shared animated disclosure with Reduce Motion; hide chevron for empty meals. Left-aligned floating confirmations with identical neutral selection material and red destructive text. Food Logs popup compact floating; Insights top selected interval/target and top-five Others one-decimal. Preserve Apple native Liquid Glass, 285ms nav glide, USDA/data/target semantics, current architecture/tests. No new features, broad refactor, speculative dead-file removal or fitmacros-prod modification. Workflow A one guarded main commit only after validation; actual user/native/CI/deploy acceptance separate. .claude mirrors .agents exactly.

# nutrition-and-food-logging

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Food Log detail, individual-delete and meal Delete All confirmation, Copy and More Actions are Floating; More Actions contextual/anchored and viewport-aware. Plus logging, manual and AI-assisted portion/serving finalization are Fixed; actual capture is dedicated FullscreenCamera. Preserve selected ISO date, nutrient snapshots, entry CRUD, target history and meaningful saves; no destructive dismissal. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md` when relevant. Source migration candidate implemented 22 October (validation and visual review still pending); `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for UI/material/motion changes. Preserve selected date, food entries, nutritional calculations, chart axes, Copy/Delete All. Glass belongs to control/popup layers, not ordinary food cards. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains mandatory and native device verification remains an independent gate.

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
