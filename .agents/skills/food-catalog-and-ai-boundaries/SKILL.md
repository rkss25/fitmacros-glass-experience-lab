---
name: food-catalog-and-ai-boundaries
description: "Use when editing USDA local data, online index, barcode or provider AI invocation."
---

## MOST RECENT USER LOCK (23 OCT 2026) — SINGLE AUTHORITY
Before any UI, glass or meal-menu work read `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`. Replaces conflicting old shrink/vertical lift, neutral edge gradient and food spotlight/trash rules. Neutral fallback hairline is bright like approved solid-green reference, fading halfway around curved corners, with subtle halo; do not change GREEN accent drawing. Any quick touch must show minimum motion; whole header pill grows, ONLY tapped icon's background shines, icons scale and remain SHARP; entire bottom-nav capsule grows subtly until nearly touching independent + button, indicator glides/stretches. Matte cards/food entries softly dim, goal values enter smoothly on date change. Food entry hold uses one compact anchored Copy / Move / Delete menu; meal ellipsis uses Copy All / Move All / Delete All; no preview spotlight, row trash, or helper text. Move retains original IDs and nutrient snapshot, Copy leaves originals, Delete confirms. Period tracks and nav pill #FBFCFD; weekly goal detail FixedModal. Native iOS testing deferred, real system glass preserved. Workflow A guarded main in Lab only, no production writes. Older contradictory paragraphs below are HISTORICAL.

## NEWEST USER-AUTHORIZED VIDEO-REFERENCE UPDATE — 23 OCT 2026
ACTIVE: `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends previous glass lock. Fallback floating GLASS controls GROW, SHINE and spring back around CENTER; no vertical position lift, no global shrink. Genuine native iOS glass stays system-native; native iOS device validation deferred. Back hold reveals truthful known destination. Matte #FBFCFD cards dim on press; food entry long-hold focuses its snapshot with Edit/Delete; anchored menus expand and settle elastically. Metric period TRACK and date-range PeriodNavPill use same matte #FBFCFD card surface. Bottom nav 285ms glide is protected, highlighter subtly stretches while moving, but fill is FLAT except genuine iOS glass in motion. Solid GREEN rim is protected. Food Logs GoalWeekSheet is a read-only FixedModal, not floating over bottom nav. Older contrary "no scale" or "LATEST" instructions are historical. Workflow A guarded main in LAB only; native/user QA separate.

## PREVIOUS MATERIAL BASELINE — AMENDED BY VIDEO MOTION UPDATE
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

# food-catalog-and-ai-boundaries

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Serving/portion completion and AI-assisted food finalization use sustained FixedModal; small selection/confirmation uses Floating; capture is separate FullscreenCamera. No new AI/provider functionality or nutritional data recomputation. Source: `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. Current delivery updates instructions only; `WORKFLOW_A_STRICT_DIRECT_MAIN` unchanged.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for UI/material/motion changes. Keep USDA food catalog data and 37-nutrient snapshots identical across native iOS and all fallbacks. Do not invent live AI/provider integration. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains mandatory and native device verification remains an independent gate.

## Trigger
Use when editing USDA local data, online index, barcode or provider AI invocation.

## Prerequisites
Read storage/food architecture and provider attribution/licensing requirements.

## Procedure
1. Define catalog schema/version/hash, native SQLite index and web IndexedDB/equivalent, download/integrity lifecycle.
2. Implement deterministic local name search and online curated fallback, no AI.
3. Barcode uses local cache of licensed sources before online shared indexed USDA, then OFF live on miss.
4. Limit Gemini to explicit Photo, Text or Voice with consent, quota and server-side credentials.
5. Test duplicate GTIN, missing data, stale catalog and offline modes.

## Output
Lookup state machine, licensing/provenance metadata and call-count tests.

## Acceptance
Never call Gemini for normal search/barcode; offline catalog usable and version validated.

## Recovery
Roll back corrupted catalog version and retain cache last-known-good.

## Anti-pattern
Do not put API keys in client, silently substitute OFF for general search or invent nutrition.

## Example
GTIN found locally yields zero network calls; missing GTIN may query OFF only after shared-index miss.
