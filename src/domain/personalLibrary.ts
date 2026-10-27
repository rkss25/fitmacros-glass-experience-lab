import {nutrientKeys,type Food,type NutrientKey} from './types';

export type LibraryKind='recipe'|'meal';
export type LibraryIngredient={foodId:string;grams:number};
export type LibraryCollection={
 id:string;name:string;kind:LibraryKind;ingredients:LibraryIngredient[];updatedAt:number;
};

/** The collection references immutable source-food identities; composition is
 * derived at read time so editing an ingredient can update its nutrition.
 * Missing values remain unknown, never silently become zero.
 */
export function collectionAsFood(collection:LibraryCollection,foods:readonly Food[]):Food|null{
 const lookup=new Map(foods.map(food=>[food.id,food]));
 if(!collection.ingredients.length||!collection.name.trim())return null;
 let total=0;
 for(const part of collection.ingredients){
  if(!lookup.has(part.foodId)||!Number.isFinite(part.grams)||part.grams<=0||part.grams>5000)return null;
  total+=part.grams;
 }
 if(total>25000)return null;
 const per100:Partial<Record<NutrientKey,number|null>>={};
 for(const nutrient of nutrientKeys){
  let totalNutrient=0,known=true;
  for(const part of collection.ingredients){
   const value=lookup.get(part.foodId)!.per100[nutrient];
   if(value==null||!Number.isFinite(value)){known=false;break;}
   totalNutrient+=value*part.grams/100;
  }
  per100[nutrient]=known?totalNutrient*100/total:null;
 }
 return {
  id:collection.id,name:collection.name,source:collection.kind==='recipe'?'Personal recipe':'Personal meal',
  sourceUrl:'',subtitle:collection.kind==='recipe'?'Your recipe':'Your saved meal',
  barcode:null,per100,defaultLogAmount:total,measureUnit:'g',curated:true
 };
}
export function collectionTotals(collection:LibraryCollection,foods:readonly Food[]){
 const derived=collectionAsFood(collection,foods);
 const weight=collection.ingredients.reduce((sum,part)=>sum+part.grams,0);
 return {weight,per100:derived?.per100??null};
}
