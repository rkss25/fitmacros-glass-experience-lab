// Eligibility is metadata-only; the existing dish domain validates the final
// ingredient profile and portion. Never hydrate the whole result set to count it.
const bases=new Set(['raw','dry','cooked','as-sold','drained','prepared']);
const core=['calories','protein','carbohydrates','total_fat'];
export function ingredientSearchMetadata(food){
 const ref=food.ingredientReference;
 return {kind:food.catalogKind??(food.composition?.length||food.dish||food.recipe?'recipe':'food'),
  basis:ref?.basis??food.preparation,ingredientId:ref?.ingredientId??food.id,
  source:food.source,url:food.sourceUrl,amount:food.defaultLogAmount??100,unit:food.measureUnit??'g',
  density:food.gramsPerMl,coreKnown:core.every(k=>typeof food.per100?.[k]==='number'&&Number.isFinite(food.per100[k])&&food.per100[k]>=0)};
}
export function isIngredientMetadataEligible(meta){
 if(!meta||meta.kind!=='food'||!bases.has(meta.basis)||meta.ingredientId==='ph-input-lye-water-food-grade'||!meta.source?.trim()||!meta.coreKnown)return false;
 const amount=typeof meta.amount==='number'&&Number.isFinite(meta.amount)&&meta.amount>0?meta.amount:100;
 const mass=meta.unit==='mL'?amount*meta.density:amount;
 if(!Number.isFinite(mass)||mass<=0||mass>5000||(meta.unit==='mL'&&!(meta.density>0)))return false;
 try{return new URL(meta.url).protocol==='https:';}catch{return false;}
}
export const eligibleIngredientFood=food=>isIngredientMetadataEligible(ingredientSearchMetadata(food));
export const eligibleIngredientHit=hit=>hit.food?eligibleIngredientFood(hit.food):isIngredientMetadataEligible(hit.ingredientMetadata);
