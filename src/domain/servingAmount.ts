import type {Food,LogEntry} from './types';

export type AmountMode='quantity'|'weight';
export type MeasureUnit='g'|'mL';
export const FALLBACK_SERVING_GRAMS=100;

/** Gram basis for an OPTIONAL count shortcut. Source nutritional normalization is separate. */
export function resolveServingGrams(value:number|undefined|null):number{
 return typeof value==='number'&&Number.isFinite(value)&&value>0&&value<=5000
  ?value:FALLBACK_SERVING_GRAMS;
}
export function entryServingGrams(entry:LogEntry):number{
 return resolveServingGrams(entry.quantityGrams??entry.servingGrams);
}
export function foodServingGrams(food:Food):number{
 return resolveServingGrams(food.quantityGrams??food.servingGrams);
}
export function foodMeasureUnit(food:Food):MeasureUnit{
 return food.measureUnit==='mL'?'mL':'g';
}
export function entryMeasureUnit(entry:LogEntry):MeasureUnit{
 return entry.measureUnit==='mL'?'mL':'g';
}
/** Source data remains normalized to mass; mL is only supported with explicit density. */
export function measuredToGrams(amount:number,unit:MeasureUnit,gramsPerMl?:number):number{
 if(unit==='g')return amount;
 return gramsPerMl!==undefined&&Number.isFinite(gramsPerMl)&&gramsPerMl>0
  ?amount*gramsPerMl:Number.NaN;
}
export function gramsToMeasured(grams:number,unit:MeasureUnit,gramsPerMl?:number):number{
 if(unit==='g')return grams;
 return gramsPerMl!==undefined&&Number.isFinite(gramsPerMl)&&gramsPerMl>0
  ?grams/gramsPerMl:Number.NaN;
}
export function defaultLogAmount(food:Food):number{
 const value=food.defaultLogAmount;
 return value!==undefined&&Number.isFinite(value)&&value>0?value:100;
}
export function gramsFromAmount(mode:AmountMode,input:number,basisGrams:number):number{
 return mode==='quantity'?input*resolveServingGrams(basisGrams):input;
}
export function amountTextForGrams(mode:AmountMode,grams:number,basisGrams:number):string{
 const amount=mode==='quantity'?grams/resolveServingGrams(basisGrams):grams;
 return String(Number(amount.toFixed(6)));
}
export function numberText(amount:number):string{
 return Number.isFinite(amount)?String(Number(amount.toFixed(6))):'';
}

/** New entries snapshot the displayed reference amount; legacy entries keep their
 * original gram-based shortcut without consulting the mutable master catalog. */
export function entryReferenceAmount(entry:LogEntry,unit:MeasureUnit):number{
 if(unit===entryMeasureUnit(entry)&&entry.referenceAmount!==undefined&&
  Number.isFinite(entry.referenceAmount)&&entry.referenceAmount>0)return entry.referenceAmount;
 const legacy=gramsToMeasured(entryServingGrams(entry),unit,entry.gramsPerMl);
 return Number.isFinite(legacy)&&legacy>0?legacy:FALLBACK_SERVING_GRAMS;
}
export const MIN_SERVING=.25;
export const SERVING_STEP=.25;
/** Numeric draft parsing supports decimal comma without accepting exponent,
 * whitespace or empty input as a valid quantity. */
export function parsePortion(value:string):number{
 const normalized=value.replace(',','.');
 return /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)?Number(normalized):NaN;
}
/** Independent count and user-controlled amount per serving. The food's
 * per-100 g source and its curated default are not editable draft quantities. */
export type PortionDraft={serving:string;weight:string};
export function newPortion(weight:number|string):PortionDraft{
 return {serving:'1',weight:typeof weight==='number'?numberText(weight):weight};
}
/** Initial guess for a dish, not a restriction on the weight-per-serving field. */
export function dishPortion(grams:number):PortionDraft{
 const count=grams/FALLBACK_SERVING_GRAMS;
 return count>=MIN_SERVING?
  {serving:numberText(count),weight:numberText(FALLBACK_SERVING_GRAMS)}:newPortion(grams);
}
/** Component edits preserve the user’s serving count; only the resulting weight changes. */
export function portionWithEditedMass(portion:PortionDraft,grams:number):PortionDraft{
 const count=parsePortion(portion.serving);
 return Number.isFinite(count)&&count>=MIN_SERVING?
  {...portion,weight:numberText(grams/count)}:dishPortion(grams);
}
export function portionMass(portion:PortionDraft,unit:MeasureUnit,gramsPerMl?:number):number{
 const serving=parsePortion(portion.serving),weight=parsePortion(portion.weight);
 if(!Number.isFinite(serving)||serving<MIN_SERVING||!Number.isFinite(weight)||weight<=0)return NaN;
 return measuredToGrams(serving*weight,unit,gramsPerMl);
}
export function validPortion(portion:PortionDraft,unit:MeasureUnit,gramsPerMl?:number):boolean{
 const mass=portionMass(portion,unit,gramsPerMl);
 return Number.isFinite(mass)&&mass>0&&mass<=5000;
}
export function stepServing(value:string,direction:-1|1):string{
 const current=parsePortion(value);
 if(!Number.isFinite(current))return numberText(MIN_SERVING);
 return numberText(Math.max(MIN_SERVING,current+direction*SERVING_STEP));
}
export function samePortion(a:PortionDraft,b:PortionDraft):boolean{
 const same=(x:string,y:string)=>x===y||parsePortion(x)===parsePortion(y);
 return same(a.serving,b.serving)&&same(a.weight,b.weight);
}
export function portionSnapshot(portion:PortionDraft):NonNullable<LogEntry['portion']>{
 return {serving:parsePortion(portion.serving),weight:parsePortion(portion.weight)};
}
/** Recall the original pair only when it reconciles to saved mass. For old
 * entries use 1 × actual logged amount, never invent a count from per100. */
export function entryPortionDraft(entry:LogEntry,unit:MeasureUnit,gramsPerMl=entry.gramsPerMl):PortionDraft{
 const saved=entry.portion;
 if(saved&&unit===entryMeasureUnit(entry)){
  const draft={serving:numberText(saved.serving),weight:numberText(saved.weight)};
  if(validPortion(draft,unit,gramsPerMl)&&Math.abs(portionMass(draft,unit,gramsPerMl)-entry.grams)<.00001)return draft;
 }
 return newPortion(gramsToMeasured(entry.grams,unit,gramsPerMl));
}
