import type {Food} from '../domain/types';

// Compact in-app learning pack. Source identifiers and barcode origins are explicit.
// Common-food macro quantities are rounded USDA-style working figures; revalidate against
// frozen FDC export prior to production publication. Never infer unreported micronutrients.
export const foodCatalog: Food[] = [
  {id:'usda-banana-9040',name:'Banana',subtitle:'Raw, ripe · 100 g',source:'USDA SR Legacy · NDB 9040',
   sourceUrl:'https://fdc.nal.usda.gov/food-search/?query=bananas%2C%20raw',barcode:null,
   per100:{calories:89,protein:1.09,carbohydrates:22.84,total_fat:.33,fiber:2.6,total_sugars:12.23,potassium:358}},
  {id:'usda-egg-1123',name:'Egg, whole',subtitle:'Grade A, large · 100 g',source:'USDA SR Legacy · NDB 1123',
   sourceUrl:'https://fdc.nal.usda.gov/food-search/?query=Eggs%2C%20Grade%20A',barcode:null,
   per100:{calories:143,protein:12.56,carbohydrates:.72,total_fat:9.51,saturated_fat:3.13,cholesterol:372}},
  {id:'usda-almond-12061',name:'Almonds',subtitle:'Whole, raw · 100 g',source:'USDA SR Legacy · NDB 12061',
   sourceUrl:'https://fdc.nal.usda.gov/food-search/?query=almonds%20whole',barcode:null,
   per100:{calories:579,protein:21.15,carbohydrates:21.55,total_fat:49.93,fiber:12.5}},
  {id:'usda-apple-9500',name:'Apple',subtitle:'Red Delicious, raw · 100 g',source:'USDA SR Legacy · NDB 9500',
   sourceUrl:'https://fdc.nal.usda.gov/food-search/?query=apples%20red%20delicious',barcode:null,
   per100:{calories:52,protein:.26,carbohydrates:13.81,total_fat:.17,fiber:2.4}},
  {id:'usda-cheerios-2738636',name:'Cheerios Original',subtitle:'General Mills · 100 g',source:'USDA Branded · FDC 2738636',
   sourceUrl:'https://fdc.nal.usda.gov/food-details/2738636/nutrients',barcode:'016000275263',
   per100:{calories:359,protein:12.82,carbohydrates:74.36,total_fat:6.41,fiber:10.3,
     saturated_fat:1.28,trans_fat:0,cholesterol:0,sodium:487,total_sugars:5.13,
     added_sugars:2.6,calcium:333,iron:32.31,potassium:641}},
];
export const CATALOG_VERSION = 'usda-lab-2026-10-20-01';
export const catalogNote = 'Small USDA-linked demo catalog. Verify rounded common-food macros against the original USDA dataset before production use.';
