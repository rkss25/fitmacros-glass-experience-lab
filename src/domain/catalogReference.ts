import type {DemoState,Food,LogEntry} from './types';
import type {WeightBasis} from './dishRecipe';
export type CatalogKind='food'|'recipe'|'meal';
export type CatalogFood=Food&{catalogKind?:CatalogKind;catalogVersion?:string;resultQualifier?:string;ingredientReference?:{ingredientId:string;profileId:string;basis:WeightBasis}};
export const catalogResultQualifier=(food:Food)=>(food as CatalogFood).resultQualifier;
/** Shared descriptor resolution: prefer real source metadata, then known preparation
 * and composition. Historical snapshots never acquire mutable current metadata. */
function distinctDescriptor(name:string,values:readonly (string|undefined)[]):string{
 const normalize=(value:string)=>value.trim().toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ');
 const seen=new Set([normalize(name)]);
 return values.flatMap(value=>(value??'').split(' · ')).map(value=>value.trim())
  .filter(value=>{const key=normalize(value);if(!key||seen.has(key))return false;seen.add(key);return true;}).join(' · ');
}
export function loggedFoodDescriptor(entry:LogEntry):string{
 const parts=entry.dish?.ingredients.map(line=>line.name)??entry.composition?.map(line=>line.name)??[];
 return distinctDescriptor(entry.foodName,parts.slice(0,3))||entry.meal+' · '+entry.date;
}
export function foodDescriptor(food:Food,original?:LogEntry):string{
 if(original)return loggedFoodDescriptor(original);
 const catalog=food as CatalogFood;
 const basis=catalog.ingredientReference?.basis??food.preparation;
 const preparation=basis?({'raw':'Raw','dry':'Dry','cooked':'Cooked','as-sold':'As sold','drained':'Drained','prepared':'Prepared'} as const)[basis]:undefined;
 const parts=food.dish?.ingredients.map(line=>line.name)??food.composition?.map(line=>line.name)??[];
 const metadata=distinctDescriptor(food.name,[catalogResultQualifier(food),food.subtitle,preparation]);
 return metadata||distinctDescriptor(food.name,parts.slice(0,3))||food.source.trim()||
  (catalog.catalogKind==='recipe'?'Recipe':catalog.catalogKind==='meal'?'Meal':'Food');
}
export const catalogResultLabel=(food:Food)=>[food.name,catalogResultQualifier(food)].filter(Boolean).join(', ');
export const COLLIDING_ID='fitmacros-egg-raw';
export const HISTORICAL_ID='legacy:'+COLLIDING_ID;
export const referenceVersion=(value:Food|LogEntry)=>(value as {catalogVersion?:string}).catalogVersion;
export const catalogSnapshot=(value:Food|LogEntry)=>referenceVersion(value)?{catalogVersion:referenceVersion(value)}:{};
// Diary identities and nutrition are NEVER rewritten. Old references to the one colliding ID
// have an explicit compatibility address, leaving new canonical references unambiguous.
export function savedEntryCatalogId(entry:LogEntry,curated:boolean){
 return curated&&entry.foodId===COLLIDING_ID&&(!referenceVersion(entry)||referenceVersion(entry)==='legacy')?HISTORICAL_ID:entry.foodId;
}
type ReferenceState=DemoState&{catalogReferencesV1?:true};
export function migrateCatalogReferences(state:DemoState):DemoState{
 const previous=state as ReferenceState;
 if(previous.catalogReferencesV1)return state;
 const historical=(id:string)=>id===COLLIDING_ID?HISTORICAL_ID:id;
 const next:ReferenceState={...previous,catalogReferencesV1:true,
  favoriteFoodIds:previous.favoriteFoodIds?.map(historical),
  userCollections:previous.userCollections?.map(c=>({...c,ingredients:c.ingredients.map(p=>typeof p.foodId==='string'?{...p,foodId:historical(p.foodId)}:p)}))};
 return next;
}
