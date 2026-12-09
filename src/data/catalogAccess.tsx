import {createContext,useContext} from 'react';
import type {Food} from '../domain/types';
import type {CatalogFood,CatalogKind} from '../domain/catalogReference';
import type {LibraryCollection,LibraryIngredient} from '../domain/personalLibrary';
import type {SearchIndex} from '../domain/searchResults.mjs';
export type CatalogOptions={kind?:CatalogKind|null;limit?:number;offset?:number};
export type CatalogAccess={
 curated:boolean;version:string;count:number;
 /** Complete metadata matches, independent saved-identity lookup and bounded hydration.
  * Optional only for the retired SQLite compatibility adapter. */
 searchIndex?:SearchIndex;
 search:(query:string,options?:CatalogOptions)=>CatalogFood[];
 detail:(id:string,options?:{historical?:boolean})=>CatalogFood|null;
 historical:(id:string)=>CatalogFood|null;
 barcode:(value:string)=>CatalogFood|null;
 demoFoods:()=>Food[];
 /** Editable curated dishes for the isolated Library recipe browser. */
 browseDishes?:(query:string)=>CatalogFood[];
};
export const CatalogContext=createContext<CatalogAccess|null>(null);
export function useCatalog(){const value=useContext(CatalogContext);if(!value)throw Error('CatalogProvider missing');return value;}
export function uniqueFoods<T extends Food>(foods:T[]):T[]{const seen=new Set<string>();return foods.filter(f=>!seen.has(f.id)&&!!seen.add(f.id));}
export function referencedCatalogFoods(catalog:CatalogAccess,collections:readonly LibraryCollection[],extra:readonly LibraryIngredient[]=[]):CatalogFood[]{
 const ids=new Set([...collections.flatMap(c=>c.ingredients),...extra].map(p=>p.recipeId??p.foodId).filter((id):id is string=>typeof id==='string'));
 return [...ids].flatMap(id=>{const food=catalog.detail(id);return food?[food]:[]});
}
export function searchCatalogPages(catalog:CatalogAccess,query:string,kind:CatalogKind|null,limit:number):CatalogFood[]{
 if(!Number.isSafeInteger(limit)||limit<1||limit>500)throw Error('Invalid catalog page window');
 const result:CatalogFood[]=[];
 while(result.length<limit){const size=Math.min(100,limit-result.length);const page=catalog.search(query,{kind,limit:size,offset:result.length});result.push(...page);if(page.length<size)break;}
 return result;
}
