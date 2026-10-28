import {useMemo} from 'react';
import {useDemo} from '../data/demo';
import type {Food} from '../domain/types';
import type {LibraryCollection} from '../domain/personalLibrary';
import type {PersonalKind} from './PersonalLibraryEditor';

export const personalLibraryKinds=['Foods','Recipes','Meals'] as const satisfies readonly PersonalKind[];
export type PersonalLibraryListItem={id:string;kind:PersonalKind;name:string;subtitle:string;updatedAt:number};

// Stable empty references keep list memoization predictable before persistence is populated.
const emptyFoods:readonly Food[]=[];
const emptyCollections:readonly LibraryCollection[]=[];

/** Single source for both Library home recents and full category listings. */
export function usePersonalLibraryItems():readonly PersonalLibraryListItem[]{
 const {state}=useDemo();
 const foods=state.userFoods??emptyFoods,collections=state.userCollections??emptyCollections;
 return useMemo(()=>[
  ...foods.map(food=>({id:food.id,kind:'Foods' as const,name:food.name,
   subtitle:food.subtitle,updatedAt:food.updatedAt??0})),
  ...collections.map(item=>({id:item.id,kind:(item.kind==='recipe'?'Recipes':'Meals') as PersonalKind,
   name:item.name,subtitle:item.ingredients.length+(item.kind==='meal'?' items':' ingredients'),updatedAt:item.updatedAt}))
 ],[foods,collections]);
}

export function personalLibraryKindFromSlug(value:string|string[]|undefined):PersonalKind|null{
 if(typeof value!=='string')return null;
 return personalLibraryKinds.find(kind=>kind.toLowerCase()===value.toLowerCase())??null;
}
