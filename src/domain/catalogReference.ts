import type {DemoState,Food,LogEntry} from './types';
import type {WeightBasis} from './dishRecipe';
export type CatalogKind='food'|'recipe'|'meal';
export type CatalogFood=Food&{catalogKind?:CatalogKind;catalogVersion?:string;resultQualifier?:string;ingredientReference?:{ingredientId:string;profileId:string;basis:WeightBasis}};
export const catalogResultQualifier=(food:Food)=>(food as CatalogFood).resultQualifier;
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
