import {foodCatalog,CATALOG_VERSION,bundledFoodCount} from './catalog';
import {findByBarcode,searchFoods} from '../domain/logic';
import {COLLIDING_ID,HISTORICAL_ID} from '../domain/catalogReference';
import type {CatalogAccess,CatalogOptions} from './catalogAccess';
import {createFoodSearchIndex,type SearchContext} from '../domain/searchResults.mjs';

const byId=new Map(foodCatalog.map(food=>[food.id,food]));
const historical:CatalogAccess['historical']=(id)=>{
 const food=byId.get(id===HISTORICAL_ID?COLLIDING_ID:id);
 return food?{...food,id,catalogKind:'food',catalogVersion:'legacy'}:null;
};
const usda=foodCatalog.filter(food=>!food.curated);
const legacyIndex=createFoodSearchIndex(foodCatalog);
const usdaIndex=createFoodSearchIndex(usda);
export function searchUsdaFallback(query:string,{kind=null,limit=30,offset=0}:CatalogOptions={}){
 if((kind&&kind!=='food')||query.length>160||!/[\p{L}\p{N}]/u.test(query)||!Number.isSafeInteger(limit)||limit<1||limit>100||
  !Number.isSafeInteger(offset)||offset<0||offset>500)return [];
 return searchFoods(usda,query,limit+offset).slice(offset,offset+limit).map(food=>({
  ...food,catalogKind:'food' as const,catalogVersion:'legacy',resultQualifier:'',
 }));
}
export function withUsdaFallback(indexed:Omit<CatalogAccess,'demoFoods'>):CatalogAccess{
 const searchIndex=indexed.searchIndex;
 return {...indexed,demoFoods:()=>foodCatalog,
  ...(searchIndex?{searchIndex:{
   matches:(q:string,context?:SearchContext)=>{const hits=searchIndex.matches(q,context);return hits.length?hits:usdaIndex.matches(q,context);},
   matchSaved:searchIndex.matchSaved,
   hydrate:searchIndex.hydrate,
  }}:{}),
  search:(query,options)=>{
   if(!query.trim())return [];
   const hits=indexed.search(query,options);
   if(hits.length)return hits;
   if(options?.offset&&indexed.search(query,{kind:options.kind,limit:1}).length)return [];
   return searchUsdaFallback(query,options);
  },
  barcode:value=>indexed.barcode(value)??legacyCatalog.barcode(value),
 };
}
export const legacyCatalog:CatalogAccess={curated:false,version:CATALOG_VERSION,count:bundledFoodCount,searchIndex:legacyIndex,
 search:(query,{kind=null,limit=30,offset=0}={})=>kind&&kind!=='food'?[]:searchFoods(foodCatalog,query,limit+offset).slice(offset,offset+limit),
 detail:historical,historical,barcode:value=>findByBarcode(foodCatalog,value)??null,demoFoods:()=>foodCatalog};
