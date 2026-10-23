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
