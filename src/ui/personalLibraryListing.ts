import {useMemo} from 'react';
import {useDemo} from '../data/demo';
import type {Food} from '../domain/types';
import type {LibraryCollection} from '../domain/personalLibrary';
import type {PersonalKind} from './PersonalLibraryEditor';

export const personalLibraryKinds=['Foods','Recipes','Meals'] as const satisfies readonly PersonalKind[];
export type PersonalLibraryListItem={id:string;kind:PersonalKind;name:string;subtitle:string;updatedAt:number;createdAt?:number};

// Stable empty references keep list memoization predictable before persistence is populated.
const emptyFoods:readonly Food[]=[];
const emptyCollections:readonly LibraryCollection[]=[];

/** Single source for both Library home recents and full category listings. */
export function usePersonalLibraryItems():readonly PersonalLibraryListItem[]{
 const {state}=useDemo();
 const foods=state.userFoods??emptyFoods,collections=state.userCollections??emptyCollections;
 return useMemo(()=>[
  ...foods.map(food=>({id:food.id,kind:'Foods' as const,name:food.name,
   subtitle:food.subtitle,updatedAt:food.updatedAt??0,createdAt:food.createdAt})),
  ...collections.map(item=>({id:item.id,kind:(item.kind==='recipe'?'Recipes':'Meals') as PersonalKind,
   name:item.name,subtitle:item.ingredients.length+(item.kind==='meal'?' items':' ingredients'),updatedAt:item.updatedAt,createdAt:item.createdAt}))
 ],[foods,collections]);
}

export function personalLibraryKindFromSlug(value:string|string[]|undefined):PersonalKind|null{
 if(typeof value!=='string')return null;
 return personalLibraryKinds.find(kind=>kind.toLowerCase()===value.toLowerCase())??null;
}

/** Real creation date descending. Older records with unknown creation time
 * remain after dated records, ordered deterministically without fabricated dates. */
export function recentlyAddedItems<T extends {id:string;createdAt?:number}>(items:readonly T[],limit=5):T[]{
 return [...items].sort((a,b)=>{
  const aTime=a.createdAt!==undefined&&Number.isFinite(a.createdAt)&&a.createdAt>0?a.createdAt:null;
  const bTime=b.createdAt!==undefined&&Number.isFinite(b.createdAt)&&b.createdAt>0?b.createdAt:null;
  if(aTime!==null&&bTime!==null)return bTime-aTime||a.id.localeCompare(b.id);
  if(aTime!==null)return -1;
  if(bTime!==null)return 1;
  return a.id.localeCompare(b.id);
 }).slice(0,Math.max(0,limit));
}
