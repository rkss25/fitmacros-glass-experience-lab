import {nutrientKeys,type Food,type LogEntry,type Nutrients} from './types';
import {entryMeasureUnit,entryPortionDraft,entryReferenceAmount,foodMeasureUnit,gramsToMeasured,measuredToGrams,numberText,parsePortion,MIN_SERVING,portionMass,portionSnapshot,samePortion,validPortion,type MeasureUnit,type PortionDraft} from './servingAmount';
import {makeNutrients,sumNutrient} from './logic';
import {scaleComposition} from './personalLibrary';
import {catalogSnapshot} from './catalogReference';

export function loggedMeasureUnit(entry:LogEntry):MeasureUnit{
 return entryMeasureUnit(entry)==='mL'&&Number.isFinite(entry.gramsPerMl)&&entry.gramsPerMl!>0?'mL':'g';
}
export function snapshotFood(entry:LogEntry):Food{
 const unit=loggedMeasureUnit(entry);
 return {...catalogSnapshot(entry),id:entry.foodId,name:entry.foodName,subtitle:'Saved logged food snapshot',
  source:'Logged food snapshot',sourceUrl:'',barcode:null,measureUnit:unit,gramsPerMl:entry.gramsPerMl,
  quantityGrams:entry.quantityGrams,servingGrams:entry.servingGrams,defaultLogAmount:entryReferenceAmount(entry,unit),
  composition:entry.composition,per100:Object.fromEntries(nutrientKeys.map(key=>[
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
 const composition=valid&&food.composition?.length&&Number.isFinite(referenceMass)&&referenceMass>0?
  scaleComposition(food.composition,grams/referenceMass):[];
 return {grams:valid?grams:NaN,valid,nutrients,composition,unit};
}
/** One edit of a top-level diary snapshot, never a library mutation. */
export function applyLoggedPortion(entry:LogEntry,portion:PortionDraft):LogEntry|null{
 const food=snapshotFood(entry),unit=loggedMeasureUnit(entry);
 const review=reviewFood(food,portion,entryReferenceAmount(entry,unit),entry);
 if(!review.valid)return null;
 if(samePortion(portion,entryPortionDraft(entry,unit)))return entry;
 return {...entry,grams:review.grams,nutrients:review.nutrients,measureUnit:unit,
  referenceAmount:entryReferenceAmount(entry,unit),portion:portionSnapshot(portion)};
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

/** The source of truth is the effective draft of every top-level item.
 * A group is a transient scaling reference, not a saved recipe or diary entry. */
export type ConfirmationPortionSubject={key:string;food:Food;portion:PortionDraft;reference:number;original?:LogEntry};
export type CombinedPortionBasis={unit:MeasureUnit;total:number;items:ConfirmationPortionSubject[]};
export function combinedPortionBasis(items:readonly ConfirmationPortionSubject[]):CombinedPortionBasis{
 const reviewed=items.map(item=>({item,...reviewFood(item.food,item.portion,item.reference,item.original)}));
 const unit=reviewed.length>0&&reviewed.every(item=>item.unit==='mL')?'mL':'g';
 const total=reviewed.reduce((sum,item)=>sum+(unit==='mL'?gramsToMeasured(item.grams,unit,item.item.food.gramsPerMl):item.grams),0);
 return {unit,total,items:items.map(({key,food,portion,reference,original})=>({key,food,portion:{...portion},reference,original}))};
}
/** A combined serving scales every reference by the same ratio. Preserve
 * per-serving weights where the count remains valid; tiny counts use the
 * existing minimum serving and reduce weight instead. No new global 5kg cap:
 * each resulting item must satisfy the existing individual mass limit. */
export function scaleCombinedPortions(basis:CombinedPortionBasis,portion:PortionDraft):Record<string,PortionDraft>|null{
 const count=parsePortion(portion.serving),weight=parsePortion(portion.weight);
 const target=count*weight;
 if(!basis.items.length||!Number.isFinite(basis.total)||basis.total<=0||!Number.isFinite(target)||count<MIN_SERVING||weight<=0)return null;
 const factor=target/basis.total;
 const changes:Record<string,PortionDraft>={};
 for(const item of basis.items){
  const current=reviewFood(item.food,item.portion,item.reference,item.original);
  if(!current.valid)return null;
  // Returning to the reference restores exact source snapshots, including
  // original count/weight representation and nullable nutrient values.
  if(Math.abs(target-basis.total)<=Math.max(1e-6,basis.total*1e-9)){
   changes[item.key]={...item.portion};continue;
  }
  const grams=current.grams*factor;
  if(!Number.isFinite(grams)||grams<=0||grams>5000)return null;
  const amount=gramsToMeasured(grams,current.unit,item.food.gramsPerMl);
  const serving=numberText(Math.max(MIN_SERVING,parsePortion(item.portion.serving)*factor));
  const next={serving,weight:numberText(amount/parsePortion(serving))};
  if(!validPortion(next,current.unit,item.food.gramsPerMl))return null;
  changes[item.key]=next;
 }
 return changes;
}
