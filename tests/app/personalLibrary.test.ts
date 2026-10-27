import test from 'node:test';
import assert from 'node:assert/strict';
import {collectionAsFood} from '../../src/domain/personalLibrary';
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
