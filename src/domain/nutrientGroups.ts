import {nutrientKeys,type NutrientKey,type WidgetMetric} from './types';

export type NutrientGroup={title:string;metrics:NutrientKey[]};
export type WidgetMetricGroup={title:string;metrics:WidgetMetric[]};
/** Shared classification for food details and widget selection. Widget-only
 * measures are deliberately not part of the 37 nutrient identities. */
export const foodNutrientGroups:NutrientGroup[]=[
 {title:'Core Nutrition',metrics:['calories','protein','carbohydrates','total_fat','water']},
 {title:'Carbohydrates',metrics:['fiber','net_carbs']},
 {title:'Fats',metrics:['saturated_fat','trans_fat','monounsaturated_fat','polyunsaturated_fat','cholesterol']},
 {title:'Sugar',metrics:['total_sugars','added_sugars','sugar_alcohols']},
 {title:'Vitamins',metrics:nutrientKeys.filter(key=>key.startsWith('vitamin_'))},
 {title:'Minerals',metrics:['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper']},
 {title:'Others',metrics:['alcohol','caffeine']}
];
export const widgetMetricGroups:WidgetMetricGroup[]=foodNutrientGroups.map(group=>({
 title:group.title,metrics:group.title==='Core Nutrition'?
  ['combined_macros',...group.metrics]:group.title==='Others'?
  [...group.metrics,'weight','entries']:[...group.metrics]
}));
