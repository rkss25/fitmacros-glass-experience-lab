import {nutrientKeys,type Food,type FoodCompositionItem,type LogEntry,type Nutrients} from './types';
import {entryMeasureUnit,entryPortionDraft,entryReferenceAmount,foodMeasureUnit,measuredToGrams,portionMass,portionSnapshot,samePortion,validPortion,type MeasureUnit,type PortionDraft} from './servingAmount';
import {makeNutrients,sumNutrient} from './logic';
import {scaleComposition} from './personalLibrary';
import {dishAtWeight} from './dishRecipe';
import {catalogSnapshot} from './catalogReference';

export function loggedMeasureUnit(entry:LogEntry):MeasureUnit{
 return entryMeasureUnit(entry)==='mL'&&Number.isFinite(entry.gramsPerMl)&&entry.gramsPerMl!>0?'mL':'g';
}
export function snapshotFood(entry:LogEntry):Food{
 const unit=loggedMeasureUnit(entry);
 return {...catalogSnapshot(entry),id:entry.foodId,name:entry.foodName,subtitle:'Saved logged food snapshot',
  source:'Logged food snapshot',sourceUrl:'',barcode:null,measureUnit:unit,gramsPerMl:entry.gramsPerMl,
  quantityGrams:entry.quantityGrams,servingGrams:entry.servingGrams,defaultLogAmount:entryReferenceAmount(entry,unit),
  composition:entry.composition,
  ...(entry.dish?{dish:dishAtWeight(entry.dish,entryReferenceAmount(entry,unit))}:{}),per100:Object.fromEntries(nutrientKeys.map(key=>[
   key,entry.nutrients[key]==null?null:entry.nutrients[key]!*100/entry.grams
  ])) as Food['per100']};
}
export function reviewFood(food:Food,portion:PortionDraft,reference:number,original?:LogEntry){
 const unit=foodMeasureUnit(food);
 const unchanged=original&&samePortion(portion,entryPortionDraft(original,unit));
 const grams=unchanged?original.grams:portionMass(portion,unit,food.gramsPerMl);
 const valid=validPortion(portion,unit,food.gramsPerMl)&&Number.isFinite(grams)&&grams>0&&grams<=5000;
 const nutrients=valid?(original&&grams===original.grams?original.nutrients:makeNutrients(food,grams)):
  Object.fromEntries(nutrientKeys.map(key=>[key,null])) as Nutrients;
 const referenceMass=measuredToGrams(reference,unit,food.gramsPerMl);
 const dish=valid&&food.dish?dishAtWeight(food.dish,grams):undefined;
 const composition:FoodCompositionItem[]=dish?dish.ingredients.map(line=>({id:line.ingredientId,name:line.name,grams:line.grams})):
  valid&&food.composition?.length&&Number.isFinite(referenceMass)&&referenceMass>0?
  scaleComposition(food.composition,grams/referenceMass):[];
 return {grams:valid?grams:NaN,valid,nutrients,composition,unit,dish};
}
/** One edit of a top-level diary snapshot, never a library mutation. */
export function applyLoggedPortion(entry:LogEntry,portion:PortionDraft):LogEntry|null{
 const food=snapshotFood(entry),unit=loggedMeasureUnit(entry);
 const review=reviewFood(food,portion,entryReferenceAmount(entry,unit),entry);
 if(!review.valid)return null;
 if(samePortion(portion,entryPortionDraft(entry,unit)))return entry;
 return {...entry,grams:review.grams,nutrients:review.nutrients,measureUnit:unit,
  referenceAmount:entryReferenceAmount(entry,unit),portion:portionSnapshot(portion),
  ...(review.dish?{dish:review.dish,composition:review.composition}:{})};
}
export function confirmationNutrients(entries:readonly {nutrients:Nutrients}[]):Nutrients{
 if(entries.length===1)return entries[0]!.nutrients;
 const totals={} as Nutrients;
 for(const key of nutrientKeys){
  const result=sumNutrient(entries,key);
  totals[key]=entries.length&&result.missing===entries.length?null:result.value;
 }
 return totals;
}
