import test from 'node:test';
import assert from 'node:assert/strict';
import {nutrientKeys,type Food} from '../../src/domain/types';
import {foodNutrientGroups,widgetMetricGroups} from '../../src/domain/nutrientGroups';
import {entryReferenceAmount,measuredToGrams,parsePortion,newPortion,portionMass,stepServing,validPortion,samePortion,portionSnapshot,entryPortionDraft} from '../../src/domain/servingAmount';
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
test('independent portion inputs multiply without changing the other field',()=>{
 const original=newPortion(50);
 assert.deepEqual(original,{serving:'1',weight:'50'});
 const two={...original,serving:'2'};
 const revised={...two,weight:'60'};
 assert.equal(portionMass(two,'g'),100);
 assert.equal(portionMass(revised,'g'),120);
 assert.equal(revised.serving,'2');
 assert.equal(two.weight,'50');
 assert.equal(portionMass({...original,serving:'0.25'},'g'),12.5);
 assert.equal(stepServing('1',1),'1.25');
 assert.equal(stepServing('1',-1),'0.75');
 assert.equal(stepServing('0.25',-1),'0.25');
 assert.equal(stepServing('0.3',-1),'0.25');
 assert.equal(validPortion({...original,serving:'0.1'},'g'),false);
 assert.equal(validPortion(newPortion(1),'g'),true);
 assert.equal(validPortion({serving:'2',weight:'3000'},'g'),false);
 assert.equal(samePortion(two,{serving:'1',weight:'100'}),false);
 assert.equal(samePortion(two,{serving:'2.0',weight:'50.0'}),true);
});
test('saved independent portion pair recalls; legacy records use one actual measured portion',()=>{
 const entry=makeEntry(egg,120,'Breakfast','2026-11-25','egg',1);
 const saved={...entry,portion:portionSnapshot({serving:'2',weight:'60'})};
 assert.deepEqual(entryPortionDraft(saved,'g'),{serving:'2',weight:'60'});
 assert.deepEqual(entryPortionDraft(entry,'g'),{serving:'1',weight:'120'});
 assert.deepEqual(entryPortionDraft({...saved,portion:{serving:9,weight:60}},'g'),{serving:'1',weight:'120'});
 assert.equal(entryReferenceAmount(saved,'g'),50);
 assert.equal(saved.nutrients.calories,168);
});
test('decimal input and real density',()=>{
 assert.equal(parsePortion('1,25'),1.25);
 assert.equal(parsePortion('.25'),.25);
 for(const value of ['',' ','-1','2e3','1,2,3','Infinity'])assert.ok(Number.isNaN(parsePortion(value)));
 assert.equal(portionMass({serving:'2',weight:'125'},'mL',1.03),257.5);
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
