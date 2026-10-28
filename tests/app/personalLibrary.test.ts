import test from 'node:test';
import assert from 'node:assert/strict';
import {collectionAsFood,ingredientReferenceFoods} from '../../src/domain/personalLibrary';
import type {Food} from '../../src/domain/types';
const a:Food={id:'a',name:'Egg',subtitle:'',source:'',sourceUrl:'',barcode:null,
 per100:{calories:140,protein:12,carbohydrates:1,total_fat:9,water:null}};
const b:Food={id:'b',name:'Oil',subtitle:'',source:'',sourceUrl:'',barcode:null,
 per100:{calories:900,protein:0,carbohydrates:0,total_fat:100,water:0}};
test('recipe nutrition is summed by ingredient grams then normalized per 100g',()=>{
 const recipe=collectionAsFood({id:'r',kind:'recipe',name:'Egg with oil',updatedAt:1,
  ingredients:[{foodId:'a',grams:100},{foodId:'b',grams:10}]},[a,b]);
 assert.ok(recipe);
 assert.equal(recipe.defaultLogAmount,110);
 assert.ok(Math.abs(recipe.per100.calories!-(230/110*100))<1e-9);
 assert.ok(Math.abs(recipe.per100.protein!-(12/110*100))<1e-9);
 assert.equal(recipe.per100.water,null);
});
test('unknown nutrition is not converted to zero and known zero remains valid',()=>{
 const recipe=collectionAsFood({id:'r',kind:'meal',name:'Test',updatedAt:1,
  ingredients:[{foodId:'b',grams:100}]},[b]);
 assert.equal(recipe?.per100.protein,0);
 assert.equal(recipe?.per100.water,0);
});
test('weight edits recalculate recipe totals without mutating an earlier snapshot',()=>{
 const recipe={id:'r',kind:'recipe' as const,name:'Eggs',updatedAt:1,
  ingredients:[{foodId:'a',grams:100},{foodId:'b',grams:10}]};
 const original=collectionAsFood(recipe,[a,b]);
 const edited=collectionAsFood({...recipe,ingredients:[{foodId:'a',grams:200},{foodId:'b',grams:10}]},[a,b]);
 assert.equal(original?.defaultLogAmount,110);
 assert.equal(edited?.defaultLogAmount,210);
 assert.ok(Math.abs(edited!.per100.calories!*2.1-(280+90))<1e-9);
 assert.equal(edited?.per100.water,null);
 assert.equal(original?.per100.water,null);
 assert.equal(recipe.ingredients[0]!.grams,100);
});
test('missing referenced ingredient and impossible portions cannot create guessed nutrition',()=>{
 const value={id:'r',kind:'recipe' as const,name:'Recipe',updatedAt:1,
  ingredients:[{foodId:'missing',grams:100}]};
 assert.equal(collectionAsFood(value,[a]),null);
 assert.equal(collectionAsFood({...value,ingredients:[{foodId:'a',grams:0}]},[a]),null);
});

test('meal combines a recipe portion and standalone food without changing recipe nutrition',()=>{
 const recipe={id:'breakfast-eggs',kind:'recipe' as const,name:'Scrambled eggs',updatedAt:1,
  ingredients:[{foodId:'a',grams:100},{foodId:'b',grams:10}]};
 const meal={id:'breakfast',kind:'meal' as const,name:'Breakfast',updatedAt:2,
  ingredients:[{recipeId:'breakfast-eggs',grams:55},{foodId:'a',grams:50}]};
 const result=collectionAsFood(meal,[a,b],[recipe]);
 assert.ok(result);
 assert.equal(result.defaultLogAmount,105);
 // Half of a recipe (115 kcal) plus a 50g egg (70 kcal).
 assert.ok(Math.abs(result.per100.calories!*1.05-185)<1e-8);
 assert.ok(Math.abs(collectionAsFood(recipe,[a,b])!.per100.calories!*1.1-230)<1e-8);
});
test('meals reject unresolved recipes and recipes reject nested recipes',()=>{
 const missing={id:'m',kind:'meal' as const,name:'Breakfast',updatedAt:1,
  ingredients:[{recipeId:'unknown',grams:100}]};
 assert.equal(collectionAsFood(missing,[a,b],[]),null);
 const nested={id:'r',kind:'recipe' as const,name:'Invalid',updatedAt:1,
  ingredients:[{recipeId:'other',grams:100}]};
 assert.equal(collectionAsFood(nested,[a,b],[]),null);
});
test('meal portions recalculate from the latest recipe without mutating meal references',()=>{
 const recipe={id:'r',kind:'recipe' as const,name:'Egg',updatedAt:1,
  ingredients:[{foodId:'a',grams:100}]};
 const meal={id:'m',kind:'meal' as const,name:'Plate',updatedAt:1,
  ingredients:[{recipeId:'r',grams:100},{foodId:'b',grams:10}]};
 const previous=collectionAsFood(meal,[a,b],[recipe]);
 const updated=collectionAsFood(meal,[a,b],[{...recipe,ingredients:[{foodId:'a',grams:50},{foodId:'b',grams:50}]}]);
 assert.ok(previous&&updated);
 assert.notEqual(previous.per100.calories,updated.per100.calories);
 assert.equal(meal.ingredients[0]!.grams,100);
});

test('Library ingredient lookup excludes USDA prepared dishes but retains personal and reference foods',()=>{
 const prepared:Food={...a,id:'prepared',source:'USDA FNDDS 2021–2023'};
 const processed:Food={...a,id:'branded',source:'USDA Branded GDSN'};
 const personal:Food={...a,id:'mine',source:'Personal food'};
 const raw:Food={...a,id:'raw',source:'USDA SR Legacy 2018'};
 const selected=ingredientReferenceFoods([prepared,processed,personal,raw]);
 assert.deepEqual(selected.map(food=>food.id),['mine','raw']);
});
