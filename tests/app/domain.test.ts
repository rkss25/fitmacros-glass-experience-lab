import test from 'node:test';
import assert from 'node:assert/strict';
import {foodCatalog} from '../../src/data/catalog';
import {nutrientKeys} from '../../src/domain/types';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods,sumNutrient,ageYears,estimateTargets,targetsForDay,validateProfile} from '../../src/domain/logic';
import type {Profile} from '../../src/domain/types';
const demoProfile:Profile={email:'demo@fitmacros.app',verifiedInDemo:true,birthday:'1994-05-14',bmrCalculationSex:'female',heightCm:165,weightKg:67.5,activity:'moderate',goal:'maintain',targetWeightKg:67.5,weeklyPaceFraction:0};

const day='2026-10-20';
test('exact 37 tracked nutrients without invented values',()=>{
 assert.equal(nutrientKeys.length,37);
 assert.equal(new Set(nutrientKeys).size,37);
 const n=makeNutrients(foodCatalog[0]!,100);
 assert.equal(Object.keys(n).length,37);
 assert.equal(n.calories,89);
 assert.equal(n.net_carbs,null);
 assert.equal(n.vitamin_a,3);assert.equal(n.vitamin_c,8.7);
});
test('zero, missing and partial sums remain distinct',()=>{
 const branded=makeEntry(foodCatalog[4]!,39,'Breakfast',day,'branded',1);
 const banana=makeEntry(foodCatalog[0]!,118,'Breakfast',day,'banana',2);
 assert.equal(branded.nutrients.trans_fat,0);
 assert.equal(banana.nutrients.trans_fat,null);
 const total=sumNutrient([branded,banana],'trans_fat');
 assert.equal(total.value,0); assert.equal(total.missing,1); assert.equal(total.complete,false);
});
test('local search, safe serving and barcode use verified catalog',()=>{
 assert.equal(searchFoods(foodCatalog,'cheerios')[0]!.name,'Cheerios Original');
 assert.equal(searchFoods(foodCatalog,'egg')[0]!.id,'fitmacros-egg-raw');
 assert.equal(searchFoods(foodCatalog,'egg')[0]!.preparation,'raw');
 assert.equal(findByBarcode(foodCatalog,'016000275263')?.id,'usda-cheerios-2738636');
 assert.equal(findByBarcode(foodCatalog,'0016000275263')?.id,'usda-cheerios-2738636');
 assert.equal(findByBarcode(foodCatalog,'999999999999'),undefined);
 const e=makeEntry(foodCatalog[0]!,118,'Breakfast',day,'id',1);
 assert.equal(e.grams,118); assert.equal(e.meal,'Breakfast');assert.equal(e.nutrients.calories,105.02);
 assert.throws(()=>makeEntry(foodCatalog[0]!,0,'Lunch',day,'a',1));
});
test('profile and estimated targets require valid adult inputs',()=>{
 const p={...demoProfile};
 assert.equal(validateProfile(p,day),null);
 const t=estimateTargets(p,day);
 assert.ok(t.calories>1200&&t.protein>0&&t.carbohydrates>0&&t.total_fat>0);
 assert.ok(Math.abs(t.protein*4+t.carbohydrates*4+t.total_fat*9-t.calories)<15);
 assert.equal(ageYears('1994-05-14',day),32);
 assert.match(validateProfile({...p,birthday:'2030-01-01'},day)||'',/ages|birthday/i);
 assert.match(validateProfile({...p,goal:'lose',targetWeightKg:p.weightKg+5},day)||'',/below current/i);
});
test('targets are date-effective; later target cannot rewrite earlier diary',()=>{
 const t1=estimateTargets({...demoProfile,weightKg:67.5},'2026-09-01');
 const t2=estimateTargets({...demoProfile,weightKg:70},'2026-10-01');
 assert.equal(targetsForDay([t1,t2],'2026-09-15'),t1);
 assert.equal(targetsForDay([t1,t2],'2026-10-19'),t2);
});
test('each catalog barcode is unique and each food has explicit source',()=>{
 const barcodes=foodCatalog.filter(x=>x.barcode!==null).map(x=>x.barcode);
 assert.equal(new Set(barcodes).size,barcodes.length);
 for(const food of foodCatalog){assert.ok(food.sourceUrl.startsWith('https://'));assert.ok(food.source.length>5);assert.ok(food.per100.calories!==undefined)}
});

test('canonical male Mifflin + 0.50% weekly lose example gives 2360 kcal',()=>{
 const p:Profile={...demoProfile,birthday:'1996-01-01',bmrCalculationSex:'male',
  heightCm:175,weightKg:80,activity:'light',goal:'lose',targetWeightKg:75,weeklyPaceFraction:.005};
 const targets=estimateTargets(p,day);
 assert.equal(targets.calories,2360);
 const macros=targets.protein*4+targets.carbohydrates*4+targets.total_fat*9;
 assert.ok(Math.abs(macros-targets.calories)<15);
});
test('weekly pace does not restrict dated weight observations',()=>{
 const p={...demoProfile,weeklyPaceFraction:0};
 assert.equal(validateProfile(p,day),null);
 assert.ok(validateProfile({...p,weeklyPaceFraction:.0075},day)?.includes('weekly goal pace'));
});

test('each USDA source record exposes all 37 nutrient keys with genuine unknowns',()=>{
 for(const f of foodCatalog){assert.deepEqual(Object.keys(f.per100),[...nutrientKeys]);
  assert.ok(Object.values(f.per100).every(v=>v===null||(typeof v==='number'&&Number.isFinite(v)&&v>=0)));}
 assert.equal(foodCatalog[0]!.per100.vitamin_b6,.367);
 assert.equal(foodCatalog[4]!.per100.vitamin_b6,null);
 assert.equal(foodCatalog[4]!.per100.trans_fat,0);
});

test('precision of very small reported micronutrients is retained for small servings',()=>{
 const serving=makeNutrients(foodCatalog[0]!,10);
 assert.ok((serving.vitamin_b1??0)>0);
 assert.ok(Math.abs((serving.vitamin_b1??0)-0.0031)<1e-9);
 assert.equal(serving.sugar_alcohols,null);
 assert.equal(makeNutrients(foodCatalog[4]!,10).trans_fat,0);
});
