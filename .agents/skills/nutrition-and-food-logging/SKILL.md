---
name: nutrition-and-food-logging
description: "Use for manual search/add/edit/delete log, barcode and explicit AI-assisted capture flows."
---
# nutrition-and-food-logging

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
