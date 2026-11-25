import test from 'node:test';
import assert from 'node:assert/strict';
import {nutrientKeys,type Food} from '../../src/domain/types';
import {foodNutrientGroups,widgetMetricGroups} from '../../src/domain/nutrientGroups';
import {amountFromServing,entryReferenceAmount,measuredToGrams,parsePortion,servingFromAmount,stepServingAmount} from '../../src/domain/servingAmount';
import {collectionAsFood,scaleComposition,type LibraryCollection} from '../../src/domain/personalLibrary';
import {makeEntry} from '../../src/domain/logic';
const egg:Food={id:'egg',name:'Egg',subtitle:'',source:'test',sourceUrl:'',barcode:null,defaultLogAmount:50,
 per100:{calories:140,protein:12,water:null}};
const oil:Food={...egg,id:'oil',name:'Oil',per100:{calories:900,protein:0,water:0}};
test('37 unique nutrients and shared widget classification',()=>{
 const all=foodNutrientGroups.flatMap(group=>group.metrics);
 assert.equal(all.length,37);
 assert.deepEqual([...all].sort(),[...nutrientKeys].sort());
 assert.deepEqual(foodNutrientGroups[0]?.metrics,['calories','protein','carbohydrates','total_fat','water']);
 assert.deepEqual(foodNutrientGroups.at(-1)?.metrics,['alcohol','caffeine']);
 const widgets=widgetMetricGroups.flatMap(group=>group.metrics);
 assert.equal(new Set(widgets).size,widgets.length);
 assert.ok(widgets.includes('combined_macros')&&widgets.includes('weight')&&widgets.includes('entries'));
});
test('curated reference, reciprocal amounts and quarter steps',()=>{
 assert.equal(servingFromAmount(50,50),1);
 assert.equal(amountFromServing(1.25,50),62.5);
 assert.equal(servingFromAmount(12.5,50),.25);
 assert.equal(stepServingAmount(50,50,1),62.5);
 assert.equal(stepServingAmount(50,50,-1),37.5);
 assert.equal(stepServingAmount(15,50,-1),12.5);
 assert.ok(Number.isNaN(stepServingAmount(12.5,50,-1)));
 assert.ok(Number.isNaN(amountFromServing(.1,50)));
 assert.equal(servingFromAmount(1,50),.02);
});
test('decimal input and real density',()=>{
 assert.equal(parsePortion('1,25'),1.25);
 assert.equal(parsePortion('.25'),.25);
 for(const value of ['',' ','-1','2e3','1,2,3','Infinity'])assert.ok(Number.isNaN(parsePortion(value)));
 assert.equal(measuredToGrams(amountFromServing(1,250),'mL',1.03),257.5);
 assert.ok(Number.isNaN(measuredToGrams(250,'mL')));
});
test('nested meal composition scales and snapshots without changing nutrition',()=>{
 const recipe:LibraryCollection={id:'r',name:'Egg with oil',kind:'recipe',updatedAt:1,
  ingredients:[{foodId:'egg',grams:100},{foodId:'oil',grams:10}]};
 const meal:LibraryCollection={id:'m',name:'Meal',kind:'meal',updatedAt:1,
  ingredients:[{recipeId:'r',grams:55},{foodId:'egg',grams:50}]};
 const food=collectionAsFood(meal,[egg,oil],[recipe]);
 assert.ok(food);
 assert.equal(food.defaultLogAmount,105);
 assert.equal(food.per100.water,null);
 assert.deepEqual(food.composition?.[0]?.items?.map(item=>item.grams),[50,5]);
 const scaled=scaleComposition(food.composition!,2);
 assert.deepEqual(scaled.map(item=>item.grams),[110,100]);
 assert.deepEqual(scaled[0]?.items?.map(item=>item.grams),[100,10]);
 assert.equal(food.composition?.[0]?.grams,55);
 const entry=makeEntry(food,210,'Lunch','2026-11-25','m-logged',1);
 assert.equal(entry.referenceAmount,105);
 assert.equal(entryReferenceAmount(entry,'g'),105);
 assert.notEqual(entry.composition,food.composition);
 assert.equal(entry.composition?.[0]?.items?.[0]?.grams,50);
 assert.equal(entry.nutrients.water,null);
 assert.ok(Math.abs(entry.nutrients.calories!-370)<1e-8);
});
test('legacy measurement basis and saved liquid defaults',()=>{
 const logged=makeEntry({...egg,defaultLogAmount:250,measureUnit:'mL',gramsPerMl:1.03},257.5,
  'Breakfast','2026-11-25','drink',2);
 assert.equal(entryReferenceAmount(logged,'mL'),250);
 const legacy={...logged,referenceAmount:undefined,quantityGrams:undefined,servingGrams:103};
 assert.equal(entryReferenceAmount(legacy,'mL'),100);
 assert.equal(entryReferenceAmount({...legacy,gramsPerMl:undefined},'g'),103);
});
