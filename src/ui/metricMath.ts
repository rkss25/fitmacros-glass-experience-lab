import {sumNutrient,targetsForDay} from '../domain/logic';
import {moveDate} from './weekCalendar';
import type {LogEntry,NutrientKey,Targets,WidgetMetric} from '../domain/types';

export const shiftDate=moveDate;
/** Index immutable diary entries once rather than searching 365 days on every streak render. */
const streakIndexes=new WeakMap<LogEntry[],Map<string,number>>();
function streakForDay(entries:LogEntry[],day:string):number{
 let index=streakIndexes.get(entries);
 if(!index){
  index=new Map<string,number>();
  const recorded=[...new Set(entries.map(item=>item.date))].sort();
  for(const current of recorded){
   index.set(current,Math.min(365,1+(index.get(moveDate(current,-1))??0)));
  }
  streakIndexes.set(entries,index);
 }
 const today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
 const effective=day===today&&!index.has(day)?moveDate(day,-1):day;
 return index.get(effective)??0;
}

export function daysBetween(first:string,second:string):number{
 return Math.round((Date.parse(second+'T00:00:00Z')-Date.parse(first+'T00:00:00Z'))/86400000);
}
export function metricUnit(key:WidgetMetric){
 if(key==='calories')return 'kcal';
 if(key==='weight')return 'kg';
 if(key==='entries')return 'foods';
 if(key==='streak')return 'days';
 if(key==='water')return 'ml';
 if(key==='combined_macros')return 'kcal';
 if(['cholesterol','caffeine','vitamin_c','vitamin_e','vitamin_b1','vitamin_b2','vitamin_b3','vitamin_b6','calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','copper'].includes(key))return 'mg';
 if(['vitamin_a','vitamin_d','vitamin_k','vitamin_b9','vitamin_b12','selenium'].includes(key))return 'µg';
 return 'g';
}
export function displayNumber(n:number|null|undefined){
 if(n==null||!Number.isFinite(n))return '—';
 return n.toLocaleString(undefined,{maximumFractionDigits:Math.abs(n)<10?1:0});
}
export function dailyAmount(entries:LogEntry[],metric:NutrientKey,day:string){
 const matched=entries.filter(e=>e.date===day);
 const n=sumNutrient(matched,metric);
 return {value:n.value,known:n.count>0&&n.missing<n.count,partial:n.missing>0};
}
export function dailyGoal(targets:Targets[],metric:WidgetMetric,day:string):number|null{
 if(!['calories','protein','carbohydrates','total_fat'].includes(metric))return null;
 const t=targetsForDay(targets,day);
 return t[metric as 'calories'|'protein'|'carbohydrates'|'total_fat'];
}
export function metricDaily(entries:LogEntry[],metric:WidgetMetric,day:string,weightKg:number){
 if(metric==='weight')return {value:weightKg,known:true,partial:false};
 if(metric==='combined_macros'){
  const parts=(['protein','carbohydrates','total_fat'] as const).map(k=>dailyAmount(entries,k,day));
  const reported=parts.some(v=>v.known&&v.value!==null);
  return {value:parts.reduce((sum,v,i)=>sum+(v.value??0)*([4,4,9][i]??0),0),known:reported,partial:parts.some(v=>v.partial||!v.known)};
 }
 const found=entries.filter(e=>e.date===day);
 if(metric==='entries')return {value:found.length,known:true,partial:false};
 if(metric==='streak')return {value:streakForDay(entries,day),known:true,partial:false};
 return dailyAmount(entries,metric,day);
}
export function lastDays(today:string,count:number){
 return Array.from({length:count},(_,i)=>shiftDate(today,i-count+1));
}
export function metricWeek(entries:LogEntry[],metric:WidgetMetric,today:string,weightKg:number){
 const days=lastDays(today,7);
 const points=days.map(day=>metricDaily(entries,metric,day,weightKg));
 const available=points.filter(p=>p.known);
 const avg=available.length?available.reduce((s,v)=>s+v.value,0)/available.length:null;
 return {days,points,average:metric==='weight'?weightKg:avg,partial:points.some(p=>p.partial)};
}
