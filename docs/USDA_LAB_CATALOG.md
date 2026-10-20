# Bundled USDA-linked Lab starter catalog

**Purpose:** A deliberately small in-app dataset for genuine local food search and barcode lookup. This is a demo fixture pack, not a finished nutrient database. No external API calls, arbitrary barcode invention or AI search.

| Food | ID / provenance | Barcode | Data status |
| --- | --- | --- | --- |
| Banana raw | USDA SR Legacy NDB 09040 | none | Rounded common USDA reference nutrient values; needs frozen-source reconciliation before public nutritional claims |
| Whole egg raw | USDA SR Legacy NDB 01123 | none | Rounded common USDA reference nutrient values; needs frozen-source reconciliation |
| Almonds raw | USDA SR Legacy NDB 12061 | none | Rounded common USDA reference nutrient values; needs frozen-source reconciliation |
| Apple raw | USDA SR Legacy NDB 09500 | none | Rounded common USDA reference nutrient values; needs frozen-source reconciliation |
| Cheerios Original (General Mills) | USDA Branded FoodData Central FDC 2738636 | UPC-A `016000275263` | USDA-filed per 100 g values; independently cross-verified barcode |

Branded verification references:
- [USDA FoodData Central branded record](https://fdc.nal.usda.gov/food-details/2738636/nutrients)
- [Manufacturer/retailer corroboration and USDA-filing details](https://barcodepedia.com/product/016000275263/cheerios-8-9-oz?observation=us-2021)
- [UPC product association](https://www.upcitemdb.com/upc/16000275263)

Stored data uses `null` for any unsupported nutrient out of the exact 37, and stores only genuine observed zero as zero. Portions scale from a stated 100-g nutrient basis. The catalog exports an immutable version identifier, searchable names and explicit provenance; no backend, cache refresh or license-sensitive attribution suppression. Catalog expansion later requires a checked provenance fixture test.

**Important limitation:** While the branded record was corroborated against USDA-linked third-party evidence, the four legacy generic-food numerical values were not yet re-downloaded directly from a frozen USDA source in this session. They are suitable as clearly labeled working sample values, **not certified exact USDA imports**. This discrepancy is a documented follow-up gate, not hidden behind a claim that every nutrient value is fully verified.

## 20 October extension: 37-nutrient source coverage
Every packaged food record now has **all 37 key slots** (`null` if unreported). The initial five sources include more of their reported vitamin, mineral, fiber and fat detail, with the Food Log's expandable Nutrition Facts exposing the complete schema. There is still no claim that a given source reports all 37 measured values. The four SR Legacy foods need an automated frozen-USDA-export reconciliation before commercial release; this is not a certification of the rounded demonstration figures. In-product manual entry leaves unentered micros null.
