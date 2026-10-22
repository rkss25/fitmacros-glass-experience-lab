---
name: food-catalog-and-ai-boundaries
description: "Use when editing USDA local data, online index, barcode or provider AI invocation."
---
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
