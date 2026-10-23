import packedRows from './usda-bundled.generated.json';
import type {Food,Nutrients} from '../domain/types';
import {nutrientKeys} from '../domain/types';
// Every bundled record exposes the complete approved 37-nutrient contract. Only reported
// source quantities become numbers; unavailable values remain null, not invented zeros.
function full(partial:Partial<Nutrients>):Nutrients{
 const all={} as Nutrients;
 for(const key of nutrientKeys) all[key]=partial[key]??null;
 return all;
}
function item(id:string,name:string,subtitle:string,source:string,sourceUrl:string,
 barcode:string|null,per100:Partial<Nutrients>):Food {
 return {id,name,subtitle,source,sourceUrl,barcode,per100:full(per100)};
}
const seedCatalog:Food[]=[
 item('usda-banana-9040','Banana','Raw, ripe · 100 g','USDA SR Legacy · NDB 09040',
  'https://fdc.nal.usda.gov/food-search/?query=Bananas%2C%20raw',null,
  {calories:89,protein:1.09,carbohydrates:22.84,total_fat:.33,fiber:2.6,total_sugars:12.23,
  saturated_fat:.112,monounsaturated_fat:.032,polyunsaturated_fat:.073,water:74.91,
  vitamin_a:3,vitamin_c:8.7,vitamin_e:.1,vitamin_k:.5,vitamin_b1:.031,vitamin_b2:.073,
  vitamin_b3:.665,vitamin_b6:.367,vitamin_b9:20,calcium:5,iron:.26,magnesium:27,
  potassium:358,sodium:1,zinc:.15,phosphorus:22,selenium:1,copper:.078}),
 item('usda-egg-1123','Egg, whole','Raw · 100 g','USDA SR Legacy · NDB 01123',
  'https://fdc.nal.usda.gov/food-search/?query=Egg%2C%20whole%2C%20raw',null,
  {calories:143,protein:12.56,carbohydrates:.72,total_fat:9.51,total_sugars:.37,
  saturated_fat:3.126,monounsaturated_fat:3.658,polyunsaturated_fat:1.911,cholesterol:372,
  water:76.15,vitamin_a:160,vitamin_d:2,vitamin_e:1.05,vitamin_b2:.457,vitamin_b12:.89,
  calcium:56,iron:1.75,magnesium:12,potassium:138,sodium:142,zinc:1.29,
  phosphorus:198,selenium:30.7}),
 item('usda-almond-12061','Almonds','Whole, raw · 100 g','USDA SR Legacy · NDB 12061',
  'https://fdc.nal.usda.gov/food-search/?query=Almonds%2C%20raw',null,
  {calories:579,protein:21.15,carbohydrates:21.55,total_fat:49.93,fiber:12.5,
  total_sugars:4.35,saturated_fat:3.802,monounsaturated_fat:31.551,
  polyunsaturated_fat:12.329,water:4.41,vitamin_e:25.63,vitamin_b1:.205,vitamin_b2:1.138,
  vitamin_b3:3.618,vitamin_b6:.137,vitamin_b9:44,calcium:269,iron:3.71,
  magnesium:270,potassium:733,sodium:1,zinc:3.12,phosphorus:481,copper:1.031}),
 item('usda-apple-9500','Apple','With skin, raw · 100 g','USDA SR Legacy · NDB 09500',
  'https://fdc.nal.usda.gov/food-search/?query=Apples%2C%20raw%2C%20with%20skin',null,
  {calories:52,protein:.26,carbohydrates:13.81,total_fat:.17,fiber:2.4,total_sugars:10.39,
  water:85.56,vitamin_c:4.6,vitamin_a:3,vitamin_e:.18,vitamin_k:2.2,
  calcium:6,iron:.12,magnesium:5,potassium:107,sodium:1,phosphorus:11}),
 item('usda-cheerios-2738636','Cheerios Original','General Mills · 100 g',
  'USDA Branded GDSN · FDC 2738636',
  'https://fdc.nal.usda.gov/food-details/2738636/nutrients','016000275263',
  {calories:359,protein:12.82,carbohydrates:74.36,total_fat:6.41,fiber:10.3,
  total_sugars:5.13,added_sugars:2.6,saturated_fat:1.28,trans_fat:0,
  cholesterol:0,sodium:487,calcium:333,iron:32.31,potassium:641})
];
/** Frozen-source USDA per-100g records imported at npm install from official archives.
 * Each row: [FDC id, description, 1=FNDDS prepared / 0=SR Legacy, 37 nutrient slots].
 * Source nulls remain null; no fabricated barcodes or derived net carbs. */
type PackedRow=[number,string,number,(number|null)[]];
const bundledFoods=(packedRows as PackedRow[]).map(([fdcId,name,kind,amounts]):Food=>{
 const per100={} as Nutrients;
 nutrientKeys.forEach((key,index)=>{per100[key]=amounts[index]??null;});
 return {id:'fdc-'+fdcId,name,subtitle:kind===1?'Prepared dish · 100 g':'Food / ingredient · 100 g',
  source:kind===1?'USDA FNDDS 2021–2023':'USDA SR Legacy 2018',
  sourceUrl:'https://fdc.nal.usda.gov/food-details/'+fdcId+'/nutrients',barcode:null,per100};
});
export const bundledFoodCount=bundledFoods.length;
// Initial curated raw-ingredient pilot: same verified USDA nutrients, fitmacros-owned 50 g default.
// This is ONE canonical curated item, not a fabricated alternate nutrient profile.
const curatedRawEgg:Food={...seedCatalog[1]!,id:'fitmacros-egg-raw',name:'Egg',
 subtitle:'Whole · Raw · default 50 g',curated:true,preparation:'raw',
 defaultLogAmount:50,measureUnit:'g',quantityGrams:50};
export const foodCatalog:Food[]=[...seedCatalog,curatedRawEgg,...bundledFoods];
export const CATALOG_VERSION='usda-lab-2026-10-20-02-37-nutrients';
export const catalogNote='Authentic USDA FoodData Central ingredient and prepared-food records stored on-device. Each record supports 37 nutrient fields; a dash is unreported, never zero. USDA survey dishes are nutrient records, not editable recipes.';
