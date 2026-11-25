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
export function servingFromAmount(amount:number,reference:number):number{
 return Number.isFinite(amount)&&amount>0&&Number.isFinite(reference)&&reference>0?amount/reference:NaN;
}
export function amountFromServing(serving:number,reference:number):number{
 return Number.isFinite(serving)&&serving>=MIN_SERVING&&Number.isFinite(reference)&&reference>0?serving*reference:NaN;
}
/** The minimum applies to the serving controls. Direct positive mass entry
 * remains available for small ingredients and historical records. */
export function stepServingAmount(amount:number,reference:number,direction:-1|1):number{
 const serving=servingFromAmount(amount,reference);
 if(direction<0&&(!Number.isFinite(serving)||serving<=MIN_SERVING))return NaN;
 const next=Number.isFinite(serving)?Math.max(MIN_SERVING,serving+direction*SERVING_STEP):MIN_SERVING;
 return amountFromServing(next,reference);
}
