import type {CatalogFood} from './catalogReference';
import {nutrientKeys,type DemoState,type Food,type FoodCompositionItem,type NutrientKey} from './types';

/** Personal Foods and reference ingredients are building blocks, not FNDDS
 * prepared dishes. The full USDA dataset remains available to food logging.
 * SR Legacy may include prepared staples usable as ingredients (e.g. rice).
 */
export function ingredientReferenceFoods(foods:readonly Food[]):Food[]{
 return foods.filter(food=>{const kind=(food as CatalogFood).catalogKind;return (!kind||kind==='food')&&(food.source==='Personal food'||food.curated===true||food.source.startsWith('USDA SR Legacy'));});
}

export type LibraryKind='recipe'|'meal';
/** Recipe components are raw foods; meals may combine recipes with individual foods. */
export type LibraryIngredient={foodId:string;grams:number;recipeId?:never}|{recipeId:string;grams:number;foodId?:never};
export type LibraryCollection={
 id:string;name:string;kind:LibraryKind;ingredients:LibraryIngredient[];updatedAt:number;
 createdAt?:number;
};

/** Scale a reference composition without changing its definitions or rounding. */
export function scaleComposition(items:readonly FoodCompositionItem[],factor:number):FoodCompositionItem[]{
 if(!Number.isFinite(factor)||factor<=0)return [];
 return items.map(item=>({...item,grams:item.grams*factor,
  ...(item.items?.length?{items:scaleComposition(item.items,factor)}:{})}));
}

/** Composition is derived from referenced definitions. A recipe is never a meal's
 * nested mutable copy, and meals cannot reference other meals. No unknown values
 * are replaced by zero. Callers snapshot derived nutrients when logging food. */
export function collectionAsFood(collection:LibraryCollection,foods:readonly Food[],
 collections:readonly LibraryCollection[]=[],catalogRecipes:readonly Food[]=[]):Food|null{
 if(!collection.ingredients.length||!collection.name.trim())return null;
 const lookup=new Map(foods.map(food=>[food.id,food]));
 const recipes=new Map(collections.filter(item=>item.kind==='recipe').map(item=>[item.id,item]));
 const published=new Map(catalogRecipes.filter(f=>(f as CatalogFood).catalogKind==='recipe').map(f=>[f.id,f]));
 const parts:{food:Food;grams:number}[]=[];
 let total=0;
 for(const part of collection.ingredients){
  if(!Number.isFinite(part.grams)||part.grams<=0||part.grams>5000)return null;
  let food:Food|undefined|null;
  if(typeof part.recipeId==='string'){
   if(collection.kind!=='meal'||part.recipeId===collection.id)return null;
   const recipe=recipes.get(part.recipeId);
   food=recipe?collectionAsFood(recipe,foods):published.get(part.recipeId);
  }else if(typeof part.foodId==='string')food=lookup.get(part.foodId);
  else return null;
  if(!food||typeof part.foodId==='string'&&((food as CatalogFood).catalogKind==='recipe'||(food as CatalogFood).catalogKind==='meal'))return null;
  parts.push({food,grams:part.grams});
  total+=part.grams;
 }
 if(total>25000)return null;
 const per100:Partial<Record<NutrientKey,number|null>>={};
 for(const nutrient of nutrientKeys){
  let totalNutrient=0,known=true;
  for(const part of parts){
   const value=part.food.per100[nutrient];
   if(value==null||!Number.isFinite(value)){known=false;break;}
   totalNutrient+=value*part.grams/100;
  }
  per100[nutrient]=known?totalNutrient*100/total:null;
 }
 return {
  id:collection.id,name:collection.name,source:collection.kind==='recipe'?'Personal recipe':'Personal meal',
  sourceUrl:'',subtitle:collection.kind==='recipe'?'Your recipe':'Your saved meal',
  barcode:null,per100,defaultLogAmount:total,measureUnit:'g',curated:true,
  composition:parts.map(({food,grams})=>({id:food.id,name:food.name,grams,
   ...(food.composition?.length&&food.defaultLogAmount?{items:scaleComposition(food.composition,grams/food.defaultLogAmount)}:{})}))
 };
}
export function collectionTotals(collection:LibraryCollection,foods:readonly Food[],
 collections:readonly LibraryCollection[]=[]){
 const derived=collectionAsFood(collection,foods,collections);
 const weight=collection.ingredients.reduce((sum,part)=>sum+part.grams,0);
 return {weight,per100:derived?.per100??null};
}

/** Check against the latest queued library state, before deleting either the
 * definition or its favorite reference. Logged nutrient snapshots are independent. */
export class LibraryDependencyError extends Error{
 constructor(message:string){super(message);this.name='LibraryDependencyError';}
}
export function assertLibraryDeletionAllowed(kind:'food'|'recipe',id:string,collections:readonly LibraryCollection[]):void{
 if(kind==='food'&&collections.some(item=>item.ingredients.some(part=>part.foodId===id)))
  throw new LibraryDependencyError('This food is used in a saved recipe or meal. Remove it from those ingredients before deleting.');
 if(kind==='recipe'&&collections.some(item=>item.kind==='meal'&&item.ingredients.some(part=>part.recipeId===id)))
  throw new LibraryDependencyError('This recipe is used in a saved meal. Remove it from that meal before deleting.');
}

export function deleteLibraryFood(state:DemoState,id:string):DemoState{
 assertLibraryDeletionAllowed('food',id,state.userCollections??[]);
 return {...state,userFoods:(state.userFoods??[]).filter(food=>food.id!==id),
  favoriteFoodIds:(state.favoriteFoodIds??[]).filter(value=>value!==id)};
}
export function deleteLibraryCollection(state:DemoState,id:string):DemoState{
 const collections=state.userCollections??[];
 if(collections.some(item=>item.id===id&&item.kind==='recipe'))assertLibraryDeletionAllowed('recipe',id,collections);
 return {...state,userCollections:collections.filter(item=>item.id!==id),
  favoriteFoodIds:(state.favoriteFoodIds??[]).filter(value=>value!==id)};
}
