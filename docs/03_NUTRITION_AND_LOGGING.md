# Nutrition data and unified logging contract
## Canonical model
FoodDefinition {id, name, brand?, ingredients?, baseQuantity, baseUnit, unitConversions[], nutrients, sourceProvenance}; Nutrients is an extensible map of keyed nutrient observations {value|null, unit, basis, source, confidence?}. Null/absent = unknown; numeric 0 = measured/known zero. Store calories, protein, carbohydrate, total fat, saturated/trans fats, fiber, sugars, sodium, potassium, calcium, iron, cholesterol, vitamins and further supported minerals/vitamins; don't force every source to provide all fields. Maintain canonical unit conversions and precision rules: mass versus volume cannot be converted without food-specific density; kcal versus kJ must be normalized; sodium versus salt are not the same label field; per 100 g/ml, per label serving and ingredient yield are separate bases. If no reliable conversion exists, require an explicit compatible unit instead of guessing.

LogEntry {id, foodId?, snapshot, localDate, time?, category, quantity, unit, derivedNutrients}; category is Breakfast/Lunch/Dinner/Snack. Recipe {id, ingredients with quantity/unit, yield, derived nutrition}; SavedMeal {id, components}; AutoLogSchedule {id, referenced item, occurrences, recurrence, enabled, exceptions}. Preserve separation of identity, reusable food, recipe, meal, dated log and schedule.

## Unified Nutrition Facts form
Exactly one editor with every supported nutrient grouped for scannability, not separate macro/micro editors. Fields populate only when source provides evidence. Unknown remains blank. User may correct values. Nutrient units and serving basis are visible. Portion changes scale all known nutrients using a single tested function; values remain null when unknown. Preserve original per-base values and do not compound rounding. Where a label supplies % Daily Value but not a measurable amount, do not silently convert the percentage using an assumed user's limit. Show optional source/accuracy in details, not a verbose AI rationale.

## Capture and review
- Search or Ask: searchable food library and natural-language text input.
- Voice: record/transcript/edit within one coherent surface.
- Barcode: identify product and available nutrition.
- Meal photo: infer plausible foods/recipe/ingredients and available nutrients.
- Nutrition-label scan: OCR nutrition facts into the same editor, including serving size and micro values when present.
- Quick Entry: manual entry with optional label scan.
All converge on a shared draft, user verification, portion/unit adjustment, optional ingredient inspection, explicit save-as-food/recipe/meal and/or log. Multi-food results may be separate log entries or a recipe by explicit choice. No required photo retention.

## Data correctness
Known values scale by quantity; missing data never contributes a fabricated 0 and must be distinguishable in UI from a true zero. Aggregation of incomplete nutrients must report coverage/partial data rather than implying total intake is known. Known recorded components may be summed, but a partial sum is not asserted as total intake; UI labels the coverage. A known zero is valid and visually distinct from missing. A missing nutrient value must not poison other observed nutrient totals. No invented vitamin adequacy limits. Test conversion, 0.25 serving increments where appropriate, unit change, history snapshots, edits, rounding, deduplication and scheduled occurrences.
