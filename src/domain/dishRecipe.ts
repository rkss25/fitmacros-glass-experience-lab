import {FALLBACK_SERVING_GRAMS,defaultLogAmount,foodMeasureUnit,measuredToGrams} from './servingAmount';
import type {CatalogFood} from './catalogReference';
import {eligibleIngredientFood} from './ingredientSearch.mjs';
import {nutrientKeys,type Food,type NutrientKey,type Nutrients} from './types';

export type WeightBasis='raw'|'dry'|'cooked'|'as-sold'|'drained'|'prepared';
export type IngredientPortion={
 key:string;ingredientId:string;name:string;basis:WeightBasis;
 /** Quantity shown to the user, for the exact profile represented below. */
 grams:number;
 /** Cooked edible contribution after loss, absorption, or discarded input. */
 edibleGrams:number;
 /** Already resolved to the appropriate source preparation. */
 nutritionGrams:number;
 /** Explicit retained contribution for a nutrient transformed by the chosen prep. */
 retainedNutrients?:Partial<Nutrients>;
 profile:{id:string;source:string;url:string;basis?:WeightBasis;per100:Readonly<Nutrients>};
};
export type DishRecipe={
 id:string;name:string;sourceUrl:string;finishedBatchGrams:number;servings:number;
 yieldEvidence?:{type:'measured'|'fitmacros-estimate';note:string};
 instructions:readonly string[];ingredients:readonly IngredientPortion[];
 preparationInputs?:readonly {name:string;grams:number;processOnly:boolean}[];
};
export type EditableDish={recipeId:string;ingredients:readonly IngredientPortion[]};
export type IngredientEdit=
 |{type:'setWeight';key:string;grams:number}
 |{type:'remove';key:string}
 |{type:'add';ingredient:IngredientPortion};

const standardNutrients=['calories','protein','carbohydrates','total_fat'] as const;
const edibleNumber=(n:number)=>Number.isFinite(n)&&n>0&&n<=5000;
const round=(value:number)=>Math.round(value*1e8)/1e8;
const validUrl=(value:string)=>{try{return new URL(value).protocol==='https:';}catch{return false;}};
export function isIngredientPortion(line:IngredientPortion){
 return !!line.key.trim()&&!!line.ingredientId.trim()&&!!line.name.trim()&&
  ['raw','dry','cooked','as-sold','drained','prepared'].includes(line.basis)&&
  edibleNumber(line.grams)&&edibleNumber(line.edibleGrams)&&edibleNumber(line.nutritionGrams)&&
  !!line.profile.id.trim()&&!!line.profile.source.trim()&&validUrl(line.profile.url)&&
  (line.profile.basis===undefined||['raw','dry','cooked','as-sold','drained','prepared'].includes(line.profile.basis))&&
  nutrientKeys.every(k=>line.profile.per100[k]===null||
    (Number.isFinite(line.profile.per100[k])&&line.profile.per100[k]!>=0))&&
  standardNutrients.every(k=>line.profile.per100[k]!==null)&&
  Object.entries(line.retainedNutrients??{}).every(([k,v])=>nutrientKeys.includes(k as NutrientKey)&&
   (v===null?!standardNutrients.includes(k as typeof standardNutrients[number]):typeof v==='number'&&Number.isFinite(v)&&v>=0));
}
/** One verified ingredient conversion, shared by search selection and editing.
 * The chosen amount is mass; retained profile values stay per 100 g. */
export function ingredientPortionFromFood(food:Food,key:string,grams=measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl)):IngredientPortion|null{
 if(!eligibleIngredientFood(food))return null;
 const ref=(food as CatalogFood).ingredientReference,basis=ref?.basis??food.preparation;
 if(!basis)return null;
 const line:IngredientPortion={key,ingredientId:ref?.ingredientId??food.id,name:food.name,basis,
  grams,edibleGrams:grams,nutritionGrams:grams,profile:{id:ref?.profileId??food.id,source:food.source,url:food.sourceUrl,basis,
  per100:Object.fromEntries(nutrientKeys.map(k=>[k,food.per100[k]??null])) as Nutrients}};
 return isIngredientPortion(line)?line:null;
}
export function assertRecipeReady(recipe:DishRecipe):asserts recipe is DishRecipe{
 if(!recipe.id.trim()||!recipe.name.trim()||(!validUrl(recipe.sourceUrl)&&recipe.yieldEvidence?.type!=='fitmacros-estimate')||
  (recipe.yieldEvidence!==undefined&&(!['measured','fitmacros-estimate'].includes(recipe.yieldEvidence.type)||recipe.yieldEvidence.note.trim().length<10))||
  !Number.isFinite(recipe.finishedBatchGrams)||recipe.finishedBatchGrams<=0||
  !Number.isSafeInteger(recipe.servings)||recipe.servings<1||
  !edibleNumber(recipe.finishedBatchGrams/recipe.servings)||
  recipe.instructions.length<2||recipe.instructions.some(s=>s.trim().length<8||s.length>280)||
  (recipe.preparationInputs!==undefined&&(!recipe.preparationInputs.length||
   recipe.preparationInputs.some(x=>!x.name.trim()||!edibleNumber(x.grams)||typeof x.processOnly!=='boolean')))||
  !recipe.ingredients.length||recipe.ingredients.length>80||
  new Set(recipe.ingredients.map(p=>p.key)).size!==recipe.ingredients.length||
  !recipe.ingredients.every(isIngredientPortion))
  throw Error('Dish needs verified ingredient profiles, directions and edible yield.');
 const total=recipe.ingredients.reduce((sum,p)=>sum+p.edibleGrams,0);
 if(Math.abs(total-recipe.finishedBatchGrams)>Math.max(0.01,total*0.001)){
  throw Error('Edible ingredient amounts must reconcile to the finished batch.');
 }
}
function scaleLine(line:IngredientPortion,factor:number):IngredientPortion{
 return {...line,grams:round(line.grams*factor),edibleGrams:round(line.edibleGrams*factor),
  nutritionGrams:round(line.nutritionGrams*factor),
  ...(line.retainedNutrients?{retainedNutrients:Object.fromEntries(Object.entries(line.retainedNutrients)
   .map(([k,v])=>[k,v===null?null:round(v*factor)]))}:{})};
}
export function portionFromRecipe(recipe:DishRecipe,servings=1):EditableDish{
 assertRecipeReady(recipe);
 const requestedMass=FALLBACK_SERVING_GRAMS*servings;
 if(!edibleNumber(requestedMass))throw Error('Invalid dish serving count.');
 return {recipeId:recipe.id,ingredients:recipe.ingredients.map(x=>scaleLine(x,requestedMass/recipe.finishedBatchGrams))};
}
export function dishAtWeight(dish:EditableDish,grams:number):EditableDish{
 const currentGrams=dish.ingredients.reduce((total,line)=>total+line.edibleGrams,0);
 if(!edibleNumber(grams)||!edibleNumber(currentGrams))throw Error('Invalid dish weight.');
 return scaleDish(dish,grams/currentGrams);
}
export function scaleDish(dish:EditableDish,factor:number):EditableDish{
 if(!Number.isFinite(factor)||factor<=0)throw Error('Invalid dish scale.');
 return {...dish,ingredients:dish.ingredients.map(line=>scaleLine(line,factor))};
}
export function calculateIngredient(line:IngredientPortion):Nutrients{
 return Object.fromEntries(nutrientKeys.map((key)=>{
  const retained=line.retainedNutrients?.[key];
  if(retained!==undefined)return [key,retained];
  const value=line.profile.per100[key];
  return [key,value===null?null:round(value*line.nutritionGrams/100)];
 })) as Nutrients;
}
export function calculateDish(dish:EditableDish){
 const lines=dish.ingredients.map(line=>({line,nutrients:calculateIngredient(line)}));
 const amountGrams=round(lines.reduce((sum,r)=>sum+r.line.edibleGrams,0));
 const totals={} as Nutrients;
 const known={} as Record<NutrientKey,number>;
 for(const key of nutrientKeys){
  const validValues=lines.flatMap(r=>r.nutrients[key]===null?[]:[r.nutrients[key]]);
  known[key]=validValues.length;
  // A partial sum is not the dish value. Keep reported zeros numeric and
  // propagate unknowns for a nutrient if even one ingredient didn't report it.
  totals[key]=validValues.length>0&&validValues.length===lines.length?
   round(validValues.reduce((a,b)=>a+b,0)):null;
 }
 return {lines,amountGrams,totals,coverage:known};
}
export function editDishIngredient(dish:EditableDish,change:IngredientEdit):EditableDish|null{
 let rows:readonly IngredientPortion[];
 if(change.type==='add'){
  if(!isIngredientPortion(change.ingredient)||dish.ingredients.some(x=>x.key===change.ingredient.key))
   return null;
  rows=[...dish.ingredients,change.ingredient];
 }else{
  const old=dish.ingredients.find(x=>x.key===change.key);
  if(!old)return null;
  if(change.type==='remove'){
   if(dish.ingredients.length===1)return null;
   rows=dish.ingredients.filter(x=>x.key!==change.key);
  }else{
   if(!edibleNumber(change.grams))return null;
   rows=dish.ingredients.map(x=>x.key===change.key?scaleLine(x,change.grams/old.grams):x);
  }
 }
 const next={...dish,ingredients:rows};
 return rows.length<=80&&rows.every(isIngredientPortion)&&edibleNumber(calculateDish(next).amountGrams)?next:null;
}
export function dishAsPortionedFood(food:Food,dish:EditableDish):Food{
 const result=calculateDish(dish);
 if(!edibleNumber(result.amountGrams))throw Error('Invalid edible dish weight.');
 const per100=Object.fromEntries(nutrientKeys.map(k=>[k,result.totals[k]===null?null:
  round(result.totals[k]!*100/result.amountGrams)])) as Nutrients;
 return {...food,measureUnit:'g',gramsPerMl:undefined,quantityGrams:undefined,servingGrams:undefined,
  defaultLogAmount:result.amountGrams,per100,dish,
  composition:dish.ingredients.map(line=>({id:line.ingredientId,name:line.name,grams:line.grams}))};
}
