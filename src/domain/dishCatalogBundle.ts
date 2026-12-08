import {assertRecipeReady,isIngredientPortion,type DishRecipe,type IngredientPortion} from './dishRecipe';

export type SharedIngredient={
 id:string;name:string;aliases:readonly string[];defaultProfileId:string;
 profileIds:readonly string[];
};
export type CatalogNutrientProfile=IngredientPortion['profile']&{basisGrams:100};
export type LinkedIngredientAmount=Omit<IngredientPortion,'profile'|'name'>&{profileId:string};
export type LinkedDish={
 recipe:Omit<DishRecipe,'ingredients'>&{ingredients:readonly LinkedIngredientAmount[]};
 aliases:readonly string[];ingredientSearchTerms:readonly string[];
 browsePriority?:Readonly<Record<string,number>>;
 approval:{provenanceVerified:boolean;yieldVerified?:boolean};
};
export type DishCatalogBundle={
 schema:'fitmacros.dishes.v1';
 ingredients:readonly SharedIngredient[];
 profiles:readonly CatalogNutrientProfile[];
 dishes:readonly LinkedDish[];
};
const identity=(value:string)=>value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
 .replace(/[^\p{L}\p{N} ]/gu,' ').trim().replace(/\s+/g,' ');
export function resolveDishBundle(bundle:DishCatalogBundle){
 if(bundle.schema!=='fitmacros.dishes.v1'||![bundle.ingredients,bundle.profiles,bundle.dishes].every(Array.isArray))
  throw Error('Wrong dish catalog schema.');
 const byProfile=new Map(bundle.profiles.map(p=>[p.id,p]));
 const byIngredient=new Map(bundle.ingredients.map(g=>[g.id,g]));
 if(byProfile.size!==bundle.profiles.length||byIngredient.size!==bundle.ingredients.length||
  new Set(bundle.ingredients.map(g=>identity(g.name))).size!==bundle.ingredients.length)
  throw Error('Duplicate ingredient or nutrient profile.');
 for(const p of bundle.profiles){
  if(p.basisGrams!==100||!isIngredientPortion({key:p.id,ingredientId:p.id,name:p.id,basis:p.basis??'prepared',
   grams:100,nutritionGrams:100,edibleGrams:100,profile:p}))
   throw Error('Ingredient nutrient profiles must have sourced values per exactly 100 g.');
 }
 for(const ingredient of bundle.ingredients){
  if(!ingredient.id.trim()||!identity(ingredient.name)||!Array.isArray(ingredient.aliases)||
   !Array.isArray(ingredient.profileIds)||!ingredient.profileIds.includes(ingredient.defaultProfileId)||
   new Set(ingredient.profileIds).size!==ingredient.profileIds.length||
   !ingredient.profileIds.every(id=>byProfile.has(id)))throw Error('Invalid ingredient profile reference.');
  // We store alternate states as profiles of this identity, not duplicate Ingredients.
  if('grams' in ingredient||'servings' in ingredient||'weight' in ingredient||'servingGrams' in ingredient)
   throw Error('Dish quantities belong in the recipe, not on the common ingredient.');
 }
 return bundle.dishes.map(item=>{
  if(!item.approval.provenanceVerified||
   (item.recipe.yieldEvidence?.type!=='fitmacros-estimate'&&!item.approval.yieldVerified))
    throw Error('Unverified recipe sources or yield.');
  const ingredients=item.recipe.ingredients.map(line=>{
   const ingredient=byIngredient.get(line.ingredientId),profile=byProfile.get(line.profileId);
   if(!ingredient||!profile||!ingredient.profileIds.includes(profile.id))
    throw Error('Recipe references a profile outside its shared ingredient identity: '+line.ingredientId);
   const {profileId, ...amount}=line;
   void profileId;
   return {...amount,name:ingredient.name,profile};
  });
  const recipe={...item.recipe,ingredients};
  assertRecipeReady(recipe);
  return {...item,recipe};
 });
}
