---
name: food-catalog-and-ai-boundaries
description: "Use when editing USDA local data, online index, barcode or provider AI invocation."
---

## CURRENT APPROVED GLASS / CARDS / MOTION — SINGLE AUTHORITY (23 OCT 2026)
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
