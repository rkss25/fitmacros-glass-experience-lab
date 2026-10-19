# Nutrition, foods, logs and source fidelity

## Single-source domain
`src/nutrition.js` owns nutrient catalog, unit conversion, portion scaling, partial coverage aggregation, recipe composition, immutable log snapshots, seven-day dates and schedule deduplication. `src/data.js` supplies mock fixtures; `src/store.js` persists a versioned, user-editable local ledger.

FoodDefinition: identity + one baseQuantity/baseUnit, optional conversions and density, source provenance, `nutrients: {[key]: number|null}`. Null/absent means unknown; numeric zero means a measured zero. Nutrient groups include calories/protein/carbs/fat, fiber/sugar/net carbs, saturated/trans fat/cholesterol, sodium/potassium/calcium/iron/magnesium/zinc/phosphorus/selenium, vitamins A/C/D/E/K/B6/B12/folate/thiamin/riboflavin/niacin, water/caffeine/alcohol. Units defined centrally.

LogEntry: date/time/meal category, base snapshot, consumed amount/unit and scaled nutrient snapshot. A dated entry is not itself a library definition. Reusable recipes/meals hold compositional food components; AutoLogSchedule has independent day/time/category/amount occurrences and deterministic per-date IDs.

## Capture
The full nutrient form is shared across manual Quick Entry, label sample recognition and all assisted review. Only available fields prefill; missing fields stay blank. In this lab voice/photo/barcode/text/label outputs are **simulation fixtures**, not real provider inference. Captured camera frames are not stored or uploaded.

## Correctness rules
- Normalize serving basis; preserve original per-base values. Unit changes scale from the same base, not from last rounded output.
- No cross-density g/ml conversion without a verified density; sodium is not salt; %DV by itself does not establish a measurable nutrient value without reference context.
- Aggregate known values but preserve the known/total coverage fields. A partial micronutrient sum must not be presented as total daily intake.
- Historical log edits affect that log only; library food edits cannot rewrite older snapshots.
- Confirmed AI/label entries are editable; no silent re-analysis overwrites user corrections.

## Remaining gates
Real OCR/barcode/meal/voice AI provider selection, nutritional source licensing, precise provenance on each nutrient, comprehensive nutrition label unit normalization and real-device scanner/permission life cycle require separate verification. Implemented demo fixtures do not satisfy those external gates.
