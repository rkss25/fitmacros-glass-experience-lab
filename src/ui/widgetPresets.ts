import {nutrientKeys,type NutrientKey,type WidgetMetric} from '../domain/types';

export const defaultGoalMetrics:NutrientKey[]=['calories','protein','carbohydrates','total_fat','water'];
export const lockedInsightMetrics:WidgetMetric[]=['streak','calories'];
export const defaultInsightMetrics:WidgetMetric[]=['streak','calories','combined_macros','protein','carbohydrates','total_fat','water'];

const nutrientSet=new Set<string>(nutrientKeys);
export function isGoalMetric(metric:WidgetMetric):metric is NutrientKey{
 return nutrientSet.has(metric);
}
export function normalizeGoalMetrics(keys?:WidgetMetric[]):NutrientKey[]{
 const source=keys===undefined?defaultGoalMetrics:keys;
 const customizable=source.filter(isGoalMetric).filter(metric=>metric!=='calories');
 return ['calories',...customizable.filter((metric,index)=>customizable.indexOf(metric)===index)];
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
 const first=kind==='insights'?2:1;
 const from=source.indexOf(metric);
 if(from<first)return [...source];
 const to=Math.min(source.length-1,Math.max(first,from+by));
 if(to===from)return [...source];
 const reordered=[...source];reordered.splice(from,1);reordered.splice(to,0,metric);
 return reordered;
}

/** SwiftUI onMove indices are relative to the rendered movable suffix.
 * Reject stale or malformed events, never move the pinned prefix, and use
 * the insertion index in the ORIGINAL array (before removal). */
export function reorderMovableWidgets(metrics:WidgetMetric[],visibleMovable:readonly WidgetMetric[],
 sourceIndices:readonly number[],destination:number,kind:'goals'|'insights'):WidgetMetric[]{
 const source:WidgetMetric[]=kind==='insights'?normalizeInsightMetrics(metrics):normalizeGoalMetrics(metrics);
 const first=kind==='insights'?lockedInsightMetrics.length:1;
 const movable=source.slice(first);
 if(movable.length!==visibleMovable.length||movable.some((metric,index)=>metric!==visibleMovable[index]))return metrics;
 if(!Number.isInteger(destination)||destination<0||destination>movable.length||sourceIndices.length===0||
  sourceIndices.some(index=>!Number.isInteger(index)||index<0||index>=movable.length)||
  new Set(sourceIndices).size!==sourceIndices.length)return metrics;
 const indices=new Set(sourceIndices);
 const moved=movable.filter((_,index)=>indices.has(index));
 const remaining=movable.filter((_,index)=>!indices.has(index));
 const insertion=destination-sourceIndices.filter(index=>index<destination).length;
 remaining.splice(insertion,0,...moved);
 const reordered=[...source.slice(0,first),...remaining];
 return reordered.every((metric,index)=>metric===metrics[index])&&reordered.length===metrics.length?metrics:reordered;
}
