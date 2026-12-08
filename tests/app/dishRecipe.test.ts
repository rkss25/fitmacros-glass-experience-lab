import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assertRecipeReady,calculateDish,calculateIngredient,dishAsPortionedFood,editDishIngredient,portionFromRecipe,scaleDish,type DishRecipe} from '../../src/domain/dishRecipe';
import {nutrientKeys,type Nutrients} from '../../src/domain/types';

function profile(id:string,kcal:number,vitamin_c:number|null){
 const per100=Object.fromEntries(nutrientKeys.map(k=>[k,null])) as Nutrients;
 Object.assign(per100,{calories:kcal,protein:10,carbohydrates:2,total_fat:5,water:0,vitamin_c});
 return {id,source:'Test fixture',url:'https://example.test/nutrients/'+id,per100};
}
const recipe:DishRecipe={id:'test-dish',name:'Test dish',sourceUrl:'https://example.test/recipe',servings:2,
 finishedBatchGrams:300,instructions:['Prepare the ingredients.','Combine and serve.'],ingredients:[
  {key:'first',ingredientId:'a',name:'Raw input with verified yield',grams:180,
   basis:'raw',edibleGrams:150,nutritionGrams:180,profile:profile('a-raw',100,0)},
  {key:'second',ingredientId:'b',name:'Cooked input',grams:150,
   basis:'cooked',edibleGrams:150,nutritionGrams:150,profile:profile('b-cooked',200,null)},
 ]};

test('measured weight, nutrient profile basis, and finished serving are distinct',()=>{
 const half=portionFromRecipe(recipe,1.5);
 const t=calculateDish(half);
 assert.equal(t.amountGrams,150);
 assert.equal(t.totals.calories,240);
 assert.equal(t.totals.water,0);
 assert.equal(t.totals.vitamin_c,null);
 assert.equal(t.coverage.vitamin_c,1);
 assert.equal(t.lines[0]?.line.grams,90);
 assert.equal(t.lines[0]?.line.edibleGrams,75);
 assert.equal(calculateIngredient(t.lines[1]!.line).calories,150);
});
test('edit/replace/add/remove adjusts portions without mutating canonical recipe',()=>{
 const initial=portionFromRecipe(recipe,1.5);
 const heavier=editDishIngredient(initial,{type:'setWeight',key:'first',grams:180});
 assert.ok(heavier);
 assert.equal(calculateDish(heavier).amountGrams,225);
 assert.equal(calculateDish(heavier).totals.calories,330);
 const removed=editDishIngredient(heavier,{type:'remove',key:'second'});
 assert.ok(removed);
 assert.equal(calculateDish(removed).totals.calories,180);
 assert.equal(calculateDish(removed).totals.vitamin_c,0);
 assert.equal(editDishIngredient(removed,{type:'remove',key:'first'}),null);
 const again=editDishIngredient(removed,{type:'add',ingredient:initial.ingredients[1]!});
 assert.deepEqual(again,heavier);
 assert.equal(editDishIngredient(again!,{type:'add',ingredient:again!.ingredients[0]!}),null);
 assert.equal(calculateDish(initial).totals.calories,240);
 assert.equal(recipe.ingredients[0]!.edibleGrams,150);
});
test('normalized per 100 g uses complete edible total and preserves unknowns',()=>{
 const food=dishAsPortionedFood({id:'test-dish',name:'Test dish',subtitle:'',source:'Fixture',sourceUrl:'https://example.test',barcode:null,per100:{}},portionFromRecipe(recipe,1.5));
 assert.equal(food.defaultLogAmount,150);
 assert.equal(food.per100.calories,160);
 assert.equal(food.per100.vitamin_c,null);
 assert.equal(calculateDish(scaleDish(portionFromRecipe(recipe,1.5),2)).totals.calories,480);
});
test('do not admit recipes without amounts, cooking instructions or reconciled yields',()=>{
 assert.throws(()=>assertRecipeReady({...recipe,instructions:[]}));
 assert.throws(()=>assertRecipeReady({...recipe,finishedBatchGrams:200}));
 assert.throws(()=>assertRecipeReady({...recipe,ingredients:[]}));
 assert.throws(()=>assertRecipeReady({...recipe,ingredients:[recipe.ingredients[0]!,recipe.ingredients[0]!]}));
 assert.throws(()=>portionFromRecipe(recipe,60));
 assert.equal(editDishIngredient(portionFromRecipe(recipe,1.5),{type:'setWeight',key:'first',grams:NaN}),null);
});

test('a modified dish remains exact across the persisted log snapshot and subsequent edits',async()=>{
 const {makeEntry}=await import('../../src/domain/logic');
 const {snapshotFood,applyLoggedPortion}=await import('../../src/domain/confirmationDraft');
 const {dishPortion}=await import('../../src/domain/servingAmount');
 const editable=portionFromRecipe(recipe,1.5);
 const changed=editDishIngredient(editable,{type:'setWeight',key:'first',grams:180});
 assert.ok(changed);
 const food=dishAsPortionedFood({id:recipe.id,name:recipe.name,subtitle:'',source:'Fixture',
  sourceUrl:recipe.sourceUrl,barcode:null,per100:{},recipe},changed);
 const entry=makeEntry(food,225,'Dinner','2026-12-07','log-dish',1);
 const cold=JSON.parse(JSON.stringify(entry)) as typeof entry;
 assert.equal(cold.dish?.ingredients[0]?.grams,180);
 assert.equal(cold.nutrients.calories,330);
 assert.equal(cold.nutrients.vitamin_c,null);
 assert.equal(snapshotFood(cold).dish?.ingredients[0]?.profile.id,'a-raw');
 const edited=applyLoggedPortion(cold,dishPortion(450));
 assert.equal(edited?.id,'log-dish');
 assert.equal(edited?.nutrients.calories,660);
 assert.equal(edited?.dish?.ingredients[0]?.grams,360);
 assert.equal(cold.nutrients.calories,330);
 assert.equal(recipe.ingredients[0]?.grams,180);
});

test('one default curated dish serving is 100 g regardless of recipe yield or author serving count',()=>{
 const unit=portionFromRecipe(recipe);
 assert.ok(Math.abs(calculateDish(unit).amountGrams-100)<1e-6);
 assert.ok(Math.abs(calculateDish(unit).totals.calories!-160)<1e-6);
 assert.ok(Math.abs(calculateDish(portionFromRecipe(recipe,1.5)).amountGrams-150)<1e-6);
 assert.doesNotThrow(()=>assertRecipeReady({...recipe,sourceUrl:'',yieldEvidence:{type:'fitmacros-estimate',note:'Edible cooked weights modeled independently and summed.'}}));
 assert.throws(()=>assertRecipeReady({...recipe,sourceUrl:'',yieldEvidence:{type:'fitmacros-estimate',note:''}}));
});

test('dish default serving weight can still be edited independently',async()=>{
 const {dishPortion,portionMass,portionWithEditedMass}=await import('../../src/domain/servingAmount');
 const selected={...dishPortion(100),weight:'150',serving:'2'};
 assert.equal(portionMass(selected,'g'),300);
 assert.deepEqual(portionWithEditedMass(selected,310),{weight:'155',serving:'2'});
});

test('embedded dish suggestions preserve staple and reviewed preparation ranking',async()=>{
 const {createEmbeddedCatalog}=await import('../../src/data/embeddedCatalog.mjs');
 const raw={id:'potato',name:'Potato',subtitle:'',source:'Fixture',sourceUrl:'',barcode:null,per100:{},defaultLogAmount:100};
 const foods=[raw,{...raw,id:'fries',name:'French Fries'},{...raw,id:'hash',name:'Hash Browns'},{...raw,id:'baked-potato',name:'Baked Potato'},{...raw,id:'other-potato',name:'Potato'}];
 const entries=foods.map((f,i)=>({id:f.id,name:f.name,kind:i===0||i===4?'food':'recipe',scope:'base',family:'potato',priority:{potato:i},aliases:['potatoes'],ingredients:[],related:[],attributes:'',detail:''}));
 const c=createEmbeddedCatalog({schema:1,count:foods.length,version:'fixture',entries,foods,profiles:[],postings:[['potato',[0,1,2,3,4]],['potatoes',[0,1,2,3,4]]],deletions:[],barcodes:[]},()=>raw);
 assert.deepEqual(c.search('potato').map(x=>x.name),['Potato','French Fries','Hash Browns','Baked Potato','Potato']);
 assert.deepEqual(c.search('potato',{limit:2,offset:2}).map(x=>x.name),['Hash Browns','Baked Potato']);
 assert.equal(c.detail('fries')?.defaultLogAmount,100);
 assert.equal(c.detail('fries',{historical:true})?.id,'potato');
});

test('two dishes share one ingredient profile while portion weights remain recipe-specific',async()=>{
 const {resolveDishBundle}=await import('../../src/domain/dishCatalogBundle');
 const shared=profile('fdc-garlic',149,0);
 const p={...shared,basisGrams:100 as const,basis:'raw' as const};
 const ingredient={id:'garlic',name:'Garlic',aliases:[],defaultProfileId:p.id,profileIds:[p.id]};
 const get=(grams:number)=>({
  recipe:{...recipe,id:'test-'+grams,finishedBatchGrams:grams,servings:1,
   ingredients:[{key:'garlic-line',ingredientId:ingredient.id,profileId:p.id,basis:'raw' as const,grams,edibleGrams:grams,nutritionGrams:grams}]},
  aliases:[],ingredientSearchTerms:['garlic'],approval:{provenanceVerified:true,yieldVerified:true}});
 const b={schema:'fitmacros.dishes.v1' as const,ingredients:[ingredient],profiles:[p],dishes:[get(10),get(30)]};
 const [first,second]=resolveDishBundle(b);
 assert.equal(first?.recipe.ingredients[0]?.profile,second?.recipe.ingredients[0]?.profile);
 assert.equal(first?.recipe.ingredients[0]?.grams,10);
 assert.equal(second?.recipe.ingredients[0]?.grams,30);
 assert.equal(calculateIngredient(first!.recipe.ingredients[0]!).calories,14.9);
 assert.equal(calculateIngredient(second!.recipe.ingredients[0]!).calories,44.7);
 assert.throws(()=>resolveDishBundle({...b,ingredients:[{...ingredient,grams:10} as typeof ingredient]}));
 assert.throws(()=>resolveDishBundle({...b,profiles:[{...p,basisGrams:30 as 100}]}));
 assert.throws(()=>resolveDishBundle({...b,ingredients:[ingredient,{...ingredient,id:'duplicate'}]}));
});
