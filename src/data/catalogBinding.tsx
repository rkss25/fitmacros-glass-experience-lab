// Unstaged development build uses the existing frozen legacy catalog only.
// The explicitly staged iOS binding replaces this module through Metro platform resolution.
import React from 'react';
import {foodCatalog,CATALOG_VERSION,bundledFoodCount} from './catalog';
import {findByBarcode,searchFoods} from '../domain/logic';
import {COLLIDING_ID,HISTORICAL_ID} from '../domain/catalogReference';
import {CatalogContext,type CatalogAccess} from './catalogAccess';
const byId=new Map(foodCatalog.map(f=>[f.id,f]));
const detail:CatalogAccess['detail']=(id)=>{
 const food=byId.get(id===HISTORICAL_ID?COLLIDING_ID:id);
 return food?{...food,...(id===HISTORICAL_ID?{id:HISTORICAL_ID}:{}),catalogKind:'food',catalogVersion:'legacy'}:null;
};
const access:CatalogAccess={curated:false,version:CATALOG_VERSION,count:bundledFoodCount,
 search:(query,{kind=null,limit=30,offset=0}={})=>kind&&kind!=='food'?[]:searchFoods(foodCatalog,query,limit+offset).slice(offset,offset+limit),
 detail,historical:detail,barcode:value=>findByBarcode(foodCatalog,value)??null,demoFoods:()=>foodCatalog};
export function CatalogProvider({children}:{children:React.ReactNode}){return <CatalogContext.Provider value={access}>{children}</CatalogContext.Provider>;}
