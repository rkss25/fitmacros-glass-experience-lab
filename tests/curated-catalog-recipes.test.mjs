import test from 'node:test';
import assert from 'node:assert/strict';
import {describeIngredientBatch,calculateRecipeProfile} from '../scripts/catalog/curate-recipes.mjs';
import {units} from '../scripts/catalog/master.mjs';
const food={id:'f',source:{datasetId:'usda-sr-2018-04',ndbNumber:1123,description:'Egg, whole, raw, fresh'}};
const row={row:3,sequence:'1',ingredientCode:'1123',ingredientDescription:'Egg, whole, raw, fresh',grams:100,retentionCode:'0',moistureChange:0};
test('exact NDB AND description, no fabricated mapping or partial component composition',()=>{
 const batch=describeIngredientBatch([row],[food]);
 assert.equal(batch.finishedGrams,100);assert.equal(batch.components[0].id,'f');
 const mismatch=describeIngredientBatch([{...row,ingredientDescription:'Egg white'}],[food]);
 assert.equal(mismatch.ingredients[0].foodId,null);assert.equal(mismatch.components.length,0);
 const nested=describeIngredientBatch([{...row,ingredientCode:'99991234'}],[food]);
 assert.equal(nested.ingredients[0].linkStatus,'nested-or-special-source-code');assert.equal(nested.components.length,0);
 assert.throws(()=>describeIngredientBatch([row,row],[food]),/Invalid ingredient/);
 const mismatchYield=describeIngredientBatch([{...row,moistureChange:-25}],[food]);
 assert.equal(mismatchYield.finishedGrams,null);assert.equal(mismatchYield.components.length,0);
});
test('calculated recipe uses finished yield and explicit retention; unknowns are not zero',()=>{
 const per100=Object.fromEntries(Object.keys(units).map(k=>[k,null]));Object.assign(per100,{calories:100,protein:10,water:80,vitamin_c:20});
 const i={grams:100,per100,evidence:'fixture ingredient'};
 const p=calculateRecipeProfile([i],80,{method:'yield_adjusted',finishedMassEvidence:'fixture measured weight',waterAdjustmentGrams:-20});
 assert.equal(p.calories,125);assert.equal(p.protein,12.5);assert.equal(p.water,75);assert.equal(p.iron,null);
 const adjusted=calculateRecipeProfile([{...i,retention:{vitamin_c:.5}}],100,{method:'retention_adjusted',finishedMassEvidence:'fixture'});
 assert.equal(adjusted.vitamin_c,10);assert.equal(adjusted.calories,null);
 assert.throws(()=>calculateRecipeProfile([i],80,{method:'ingredient_calculated',finishedMassEvidence:'fixture'}),/mass mismatch/);
 assert.throws(()=>calculateRecipeProfile([i],80,{method:'yield_adjusted'}),/finished mass evidence/);
});
