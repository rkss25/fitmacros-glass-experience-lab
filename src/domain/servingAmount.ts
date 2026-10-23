import type {Food,LogEntry} from './types';

export type AmountMode='quantity'|'weight';
export const FALLBACK_SERVING_GRAMS=100;

/** Never confuse a per-100-g nutrient basis with a documented source serving. */
export function resolveServingGrams(sourceGrams:number|undefined|null):number{
 return typeof sourceGrams==='number'&&Number.isFinite(sourceGrams)&&sourceGrams>0&&sourceGrams<=5000
  ?sourceGrams:FALLBACK_SERVING_GRAMS;
}
/** Older saved entries intentionally retain the 100 g fallback instead of adopting a changed catalog portion. */
export function entryServingGrams(entry:LogEntry):number{
 return resolveServingGrams(entry.servingGrams);
}
export function foodServingGrams(food:Food):number{
 return resolveServingGrams(food.servingGrams);
}
export function gramsFromAmount(mode:AmountMode,input:number,basisGrams:number):number{
 return mode==='quantity'?input*resolveServingGrams(basisGrams):input;
}
/** Limit only the text representation, never the stored grams or nutrient calculation. */
export function amountTextForGrams(mode:AmountMode,grams:number,basisGrams:number):string{
 const amount=mode==='quantity'?grams/resolveServingGrams(basisGrams):grams;
 return String(Number(amount.toFixed(6)));
}
