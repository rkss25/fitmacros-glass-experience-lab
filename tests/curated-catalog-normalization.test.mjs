import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeFood,loadPinnedArchive} from '../scripts/catalog/normalize.mjs';
const foundation={id:'fixture-foundation',root:'FoundationFoods'};
const legacy={id:'fixture-legacy',root:'SRLegacyFoods'};
const n=(id,name,unitName,amount,extra={})=>({nutrient:{id,name,unitName},amount,...extra});
const food=(foodNutrients,foodPortions=[])=>({fdcId:1,description:'Synthetic test fixture',foodNutrients,foodPortions});
test('energy selection and exact folate identity',()=>{
 const raw=food([n(1008,'Energy','kcal',10),n(2047,'Metabolizable Energy (Atwater General Factor)','kcal',11),n(2048,'Metabolizable Energy (Atwater Specific Factor)','kcal',12),n(1177,'Folate, total','µg',25),n(1190,'Folate, DFE','UG',30)]);
 assert.equal(normalizeFood(raw,foundation).nutrients.calories.amount,12);
 assert.equal(normalizeFood(raw,legacy).nutrients.calories.amount,10);
 assert.equal(normalizeFood(raw,legacy).nutrients.vitamin_b9.amount,30);
 assert.equal(normalizeFood(food([raw.foodNutrients[3]]),legacy).nutrients.vitamin_b9.amount,null);
});
test('quantification limit, missing, reported zero and conflicts are distinct',()=>{
 const r=normalizeFood(food([n(1003,'Protein','g',0),n(1004,'Fat','g',0,{loq:.03}),n(1087,'Calcium','mg',1),n(1087,'Calcium','mg',2),n(1093,'Sodium','g',1)]),legacy);
 assert.equal(r.nutrients.protein.amount,0);assert.equal(r.nutrients.total_fat.reason,'quantification_limit');
 assert.equal(r.nutrients.total_fat.evidence[0].loq,.03);assert.equal(r.nutrients.calcium.reason,'invalid_or_conflicting_values');
 assert.equal(r.nutrients.sodium.reason,'definition_or_unit_mismatch');assert.equal(r.nutrients.fiber.reason,'not_reported');assert.equal(r.nutrients.net_carbs.amount,null);
 assert.equal(Object.keys(r.nutrients).length,37);
});
test('portion weights are candidates only and invalid input fails closed',()=>{
 const r=normalizeFood(food([],[{id:7,gramWeight:50,amount:1},{id:8,gramWeight:0}]),legacy);
 assert.equal(r.portionCandidates.length,1);assert.equal(r.portionCandidates[0].gramWeight,50);assert.equal(r.defaultLogAmount,undefined);assert.equal(r.missingCore.length,4);
 assert.throws(()=>normalizeFood(food([]),{root:'Other'}));assert.throws(()=>loadPinnedArchive('/not-read',legacy),/Unpinned source/);
});

test('verified Foundation dictionary fixes legacy energy, total sugars and the incorrect NLEA fat mapping',()=>{
 const raw=food([n(1008,'Energy','kcal',91),n(1063,'Sugars, Total','g',2),n(1085,'Total fat (NLEA)','g',8),n(1050,'Carbohydrate, by summation','g',3)]);
 const r=normalizeFood(raw,foundation);
 assert.equal(r.nutrients.calories.amount,91);assert.equal(r.nutrients.total_sugars.amount,2);
 assert.equal(r.nutrients.sugar_alcohols.amount,null);assert.equal(r.nutrients.carbohydrates.amount,null);
 assert.equal(normalizeFood(food([...raw.foodNutrients,n(2048,'Energy (Atwater Specific Factors)','kcal',null)]),foundation).nutrients.calories.amount,null);
});
