import {isIngredientPortion,type IngredientPortion} from '../domain/dishRecipe';
import {nutrientKeys,type DemoState,type InsightWidget} from '../domain/types';
import {migrateCatalogReferences} from '../domain/catalogReference';
import {normalizeGoalMetrics,normalizeInsightMetrics} from '../ui/widgetPresets';

// Validate persisted structure, not today's editable business limits. A legacy
// profile can be outside a new form's range without becoming corrupt data.
const object=(value:unknown):value is Record<string,unknown>=>typeof value==='object'&&value!==null&&!Array.isArray(value);
const string=(value:unknown):value is string=>typeof value==='string';
const nonempty=(value:unknown)=>string(value)&&value.length>0;
const finite=(value:unknown):value is number=>typeof value==='number'&&Number.isFinite(value);
const positive=(value:unknown)=>finite(value)&&value>0;
const date=(value:unknown)=>{
 if(!string(value)||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const parsed=new Date(value+'T12:00:00Z');
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
};
const array=(value:unknown,check:(item:unknown)=>boolean)=>Array.isArray(value)&&value.every(check);
const optional=(value:unknown,check:(item:unknown)=>boolean)=>value===undefined||check(value);
const oneOf=(value:unknown,choices:readonly string[])=>string(value)&&choices.includes(value);
const metric=(value:unknown)=>oneOf(value,[...nutrientKeys,'weight','entries','streak','combined_macros']);
const nutrient=(value:unknown)=>value===null||finite(value);
const nutrients=(value:unknown,complete:boolean)=>object(value)&&nutrientKeys.every(key=>
 complete?Object.prototype.hasOwnProperty.call(value,key)&&nutrient(value[key]):optional(value[key],nutrient));
const composition=(value:unknown):boolean=>array(value,item=>object(item)&&nonempty(item.id)&&string(item.name)&&
 positive(item.grams)&&optional(item.items,composition));
function validSavedDish(value:unknown){
 if(!object(value)||!nonempty(value.recipeId)||!Array.isArray(value.ingredients)||
    !value.ingredients.length||value.ingredients.length>80||
    new Set(value.ingredients.map(p=>object(p)?p.key:undefined)).size!==value.ingredients.length)return false;
 return value.ingredients.every(p=>{
  if(!object(p)||!object(p.profile)||!object(p.profile.per100)||
    ![p.key,p.ingredientId,p.name,p.basis,p.profile.id,p.profile.source,p.profile.url].every(nonempty))return false;
  return isIngredientPortion(p as unknown as IngredientPortion);
 });
}
const measurement=(item:Record<string,unknown>)=>optional(item.measureUnit,v=>oneOf(v,['g','mL']))&&
 optional(item.gramsPerMl,positive)&&optional(item.quantityGrams,positive)&&optional(item.servingGrams,positive);
const food=(value:unknown)=>object(value)&&nonempty(value.id)&&string(value.name)&&string(value.subtitle)&&
 string(value.source)&&string(value.sourceUrl)&&(value.barcode===null||string(value.barcode))&&nutrients(value.per100,false)&&
 optional(value.defaultLogAmount,positive)&&measurement(value)&&optional(value.composition,composition)&&
 optional(value.createdAt,finite)&&optional(value.updatedAt,finite);
const entry=(value:unknown)=>object(value)&&nonempty(value.id)&&nonempty(value.foodId)&&string(value.foodName)&&
 date(value.date)&&oneOf(value.meal,['Breakfast','Lunch','Dinner','Snack'])&&positive(value.grams)&&finite(value.createdAt)&&
 nutrients(value.nutrients,true)&&measurement(value)&&optional(value.referenceAmount,positive)&&
 optional(value.composition,composition)&&optional(value.dish,validSavedDish)&&optional(value.portion,v=>object(v)&&positive(v.serving)&&positive(v.weight));
const collection=(value:unknown)=>object(value)&&nonempty(value.id)&&string(value.name)&&oneOf(value.kind,['recipe','meal'])&&
 finite(value.updatedAt)&&optional(value.createdAt,finite)&&array(value.ingredients,p=>object(p)&&positive(p.grams)&&
 ((nonempty(p.foodId)&&p.recipeId===undefined)||(value.kind==='meal'&&nonempty(p.recipeId)&&p.foodId===undefined)));
const profile=(value:unknown,legacy:boolean)=>object(value)&&nonempty(value.email)&&value.verifiedInDemo===true&&
 date(value.birthday)&&oneOf(value.bmrCalculationSex,['male','female'])&&positive(value.heightCm)&&positive(value.weightKg)&&
 oneOf(value.activity,['sedentary','light','moderate','very'])&&oneOf(value.goal,['lose','maintain','gain'])&&
 positive(value.targetWeightKg)&&optional(value.name,string)&&
 (legacy?(value.weeklyPaceFraction==null||finite(value.weeklyPaceFraction)):finite(value.weeklyPaceFraction));
const targets=(value:unknown)=>object(value)&&date(value.effectiveDate)&&finite(value.calories)&&
 finite(value.protein)&&finite(value.carbohydrates)&&finite(value.total_fat);
function valid(value:unknown,legacy:boolean):value is DemoState{
 if(!object(value))return false;
 const maybe=(v:unknown,check:(item:unknown)=>boolean)=>legacy&&v===null||optional(v,check);
 return oneOf(value.mode,['welcome','active','onboarding'])&&profile(value.profile,legacy)&&
 array(value.entries,entry)&&array(value.targets,targets)&&Array.isArray(value.targets)&&value.targets.length>0&&
 array(value.widgets,w=>object(w)&&nonempty(w.id)&&metric(w.metric))&&
 optional(value.goalsWidgets,v=>array(v,metric))&&maybe(value.userFoods,v=>array(v,food))&&
 maybe(value.userCollections,v=>array(v,collection))&&maybe(value.favoriteFoodIds,v=>array(v,string))&&
 optional(value.deletedDemoEntryIds,v=>array(v,string));
}
export type HydrationFailure='read'|'invalid'|'initialize';
export class DemoHydrationError extends Error{
 readonly kind:HydrationFailure;
 constructor(kind:HydrationFailure,message:string){super(message);this.kind=kind;this.name='DemoHydrationError';}
}

export function assertValidDemoState(snapshot:unknown):asserts snapshot is DemoState{
 if(!valid(snapshot,false))throw new DemoHydrationError('initialize','Demo data could not be initialized.');
}

/** Read without changing storage. Only a genuinely absent key may initialize;
 * a valid legacy migration is validated again before the writer persists it. */
export async function loadDemoState(read:()=>Promise<string|null>,initialize:()=>DemoState,
 normalize:(snapshot:DemoState)=>DemoState):Promise<{snapshot:DemoState;persist:boolean}>{
 let raw:string|null;
 try{raw=await read();}catch{throw new DemoHydrationError('read','Saved demo data could not be read. Retry before making changes.');}
 if(raw===null){
  const snapshot=initialize();
  assertValidDemoState(snapshot);
  return {snapshot,persist:true};
 }
 try{
  const parsed:unknown=JSON.parse(raw);
  if(!valid(parsed,true))throw Error('Invalid saved structure');
  const before=JSON.stringify(parsed);
  const snapshot=normalize(parsed);
  if(!valid(snapshot,false))throw Error('Invalid migrated structure');
  return {snapshot,persist:JSON.stringify(snapshot)!==before};
 }catch{throw new DemoHydrationError('invalid','Saved demo data is unreadable or invalid. Retry or explicitly reset it.');}
}

// Only established migrations are allowed. Diary snapshots, IDs and unknown
// nutrient values are never recalculated or dropped during restore.
export const normalizeInsights=(widgets:InsightWidget[]):InsightWidget[]=>{
 const metrics=normalizeInsightMetrics(widgets.map(w=>w.metric));
 return metrics.map(metric=>widgets.find(w=>w.metric===metric)??{id:'default-'+metric,metric});
};
export function normalizeSavedDemoState(parsed:DemoState,curated:boolean):DemoState{
 const snapshot:DemoState={...parsed,
  profile:{...parsed.profile,weeklyPaceFraction:parsed.profile.weeklyPaceFraction??(parsed.profile.goal==='lose'?.005:parsed.profile.goal==='gain'?.0025:0)},
  goalsWidgets:normalizeGoalMetrics(parsed.goalsWidgets),widgets:normalizeInsights(parsed.widgets),
  userFoods:parsed.userFoods??[],userCollections:parsed.userCollections??[],
  favoriteFoodIds:[...new Set(parsed.favoriteFoodIds??[])]};
 return curated?migrateCatalogReferences(snapshot):snapshot;
}
