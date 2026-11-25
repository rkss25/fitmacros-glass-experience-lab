> **26 NOV 2026 — TRANSITION NOTE.** Current JSON importer remains operational. Curated master schema/staging is separate until verified migration; historical count is not current evidence. See [CL-0A](CURATED_LIBRARY_CL0A_2026_11_26.md).

# USDA bundled catalog — fitmacros Lab

## What ships

**FoodData Central official frozen downloads**, ingested as locally bundled JSON at install/build time. The app does **not** request USDA, Gemini or other search APIs during normal searches or food logging.

| Source | Release | What it supplies |
|---|---|---|
| [USDA FNDDS 2021–2023](https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_json_2024-10-31.zip) | October 2024 | Prepared-food and mixed-dish nutrient entries |
| [USDA SR Legacy](https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_json_2018-04.zip) | April 2018 | Ingredient and common-food nutrient entries |

`scripts/build-usda-catalog.mjs` downloads **both** versioned official ZIP archives on `npm install`, extracts their JSON and validates its schema. It retains unique FDC food IDs, human descriptions, source type, and up to **37** real per-100g nutrient values. Missing nutrients are **null**, including unreported added sugars, sugar alcohols and net carbs. Never infer net carbs from other nutrients without a separately approved rule. Published USDA zeros remain zeros.

Expected size from source evaluation: **more than 10,000 entries** (prior source trial returned 12,681); the actual number, source ZIP SHA-256 digests and per-nutrient coverage are recorded in `src/data/usda-coverage.generated.json` and checked by `npm run data:verify`. The generated JSON is ignored in Git but incorporated directly in Expo's local web/native bundle; offline search after build uses only this module. Installation/build initially requires network access to the published USDA archives. No AI search.

`src/data/usda-bundled.generated.json` is a compact tuple array of `[fdcId,name,isPrepared,nutrientValues]` in the exact order of `nutrientKeys`. The complete 37-key object is hydrated locally in `src/data/catalog.ts`. The five original demo seed items are retained for regression and the separately **verified** Cheerios UPC `016000275263`. No synthetic barcodes are assigned to FNDDS or SR Legacy.

## Food identity and accuracy caveats

An FNDDS record describing a dish is a **prepared-food nutrient record**, not a recipe with ingredient instructions. USDA SR Legacy is a historical frozen reference dataset. This catalog has accurate *reported* numeric nutrient values but does not guarantee every food has all 37 measured values or a verified barcode. Portions are explicitly by mass (grams). Full USDA reconciliation and data refresh governance should precede commercial claims. No homemade recipe ingredient decomposition is inferred.

Use `npm run data:verify` for count, unique IDs, provenance, coverage and null/zero validation. If the frozen official archives cannot be downloaded, the build must fail rather than silently ship five placeholder foods.
