import {nutrientKeys,type NutrientKey,type WidgetMetric} from '../domain/types';

export const defaultGoalMetrics:NutrientKey[]=['calories','protein','carbohydrates','total_fat','water'];
export const lockedInsightMetrics:WidgetMetric[]=['streak','calories'];
export const defaultInsightMetrics:WidgetMetric[]=['streak','calories','combined_macros','protein','carbohydrates','total_fat','water'];

const nutrientSet=new Set<string>(nutrientKeys);
export function isGoalMetric(metric:WidgetMetric):metric is NutrientKey{
 return nutrientSet.has(metric);
}
export function normalizeGoalMetrics(keys?:WidgetMetric[]):NutrientKey[]{
 const source=keys?.length?keys:defaultGoalMetrics;
 const filtered=source.filter(isGoalMetric);
 const unique=filtered.filter((key,index)=>filtered.indexOf(key)===index);
 return unique.length?unique:[...defaultGoalMetrics];
}
export function normalizeInsightMetrics(keys?:WidgetMetric[]):WidgetMetric[]{
 const source=keys?.length?keys:defaultInsightMetrics;
 const oldDemoPreset=source.join(',')==='calories,protein,weight,entries';
 const wanted=oldDemoPreset?defaultInsightMetrics:source;
 const result=[...lockedInsightMetrics,...wanted.filter(metric=>!lockedInsightMetrics.includes(metric))];
 return result.filter((metric,index)=>result.indexOf(metric)===index);
}
export function moveMetric(metrics:WidgetMetric[],metric:WidgetMetric,by:number,kind:'goals'|'insights'):WidgetMetric[]{
 const source:WidgetMetric[]=kind==='insights'?normalizeInsightMetrics(metrics):normalizeGoalMetrics(metrics);
 const first=kind==='insights'?2:0;
 const from=source.indexOf(metric);
 if(from<first)return [...source];
 const to=Math.min(source.length-1,Math.max(first,from+by));
 if(to===from)return [...source];
 const reordered=[...source];reordered.splice(from,1);reordered.splice(to,0,metric);
 return reordered;
}
