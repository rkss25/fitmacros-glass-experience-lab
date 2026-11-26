import test from 'node:test';
import assert from 'node:assert/strict';
import {foodExpansion,recipeExpansion,mealExpansion} from '../scripts/catalog/clean-expansion.mjs';
const taxonomy={families:{fruits:['other','pome'],vegetables:['other','roots'],meat_poultry:['beef','other'],dairy_alternatives:['milk','other'],recipes:['regional_dishes','breads_breakfast','eggs','poultry','fish_seafood','soups_stews','salads','legumes','grains','vegetables']}};
const row=(id,description,sourceCategory,more={})=>({datasetId:'usda-sr-2018-04',recordId:String(id),description,sourceCategory,missingCore:[],portionCandidates:[{sourcePortionId:id,amount:1,gramWeight:100,modifier:'1 piece',description:'1 piece',measureUnit:'undetermined'}],...more});
const registry=()=>({identities:[]});
test('editorial cohort only selects explicit eligible distinct source identities, never an arbitrary archive dump',()=>{
 const rows=[row(1,'Apples, raw, Pink Lady','Fruits and Fruit Juices'),row(2,'Apples, raw, Pink Lady','Fruits and Fruit Juices',{datasetId:'ca-cnf-2026'}),row(3,'Apple pie, prepared','Baked Products'),row(4,'Baby food, apples','Fruits and Fruit Juices'),row(5,'Carrots, raw','Vegetables and Vegetable Products',{missingCore:['protein']}),row(6,'Milk, fluid, whole','Dairy and Egg Products'),row(7,'Milk, fluid, low fat','Dairy and Egg Products',{portionCandidates:[{sourcePortionId:7,amount:1,gramWeight:30.5,modifier:'fl oz',description:'fl oz',measureUnit:'fl oz'}]})];
 const reg=registry(),result=foodExpansion(rows,rows,[],reg,taxonomy);
 assert.equal(result.items.length,2);
 assert.equal(result.items[0].source.recordId,'1');
 assert.equal(result.items[1].source.recordId,'7');
 assert.equal(result.items[1].portion.unit,'mL');
 assert.equal(result.items[1].portion.volumeUnit,'fl_oz_us');
 assert.equal(result.items[0].portion.expectedGrams,100);
 assert.equal(reg.identities.length,2);
 assert.deepEqual(foodExpansion([...rows].reverse(),[...rows].reverse(),[],registry(),taxonomy).items,result.items);
});
test('a published recipe requires a recognized preparation, exact ingredient evidence, yield and serving',()=>{
 const rows=[row(1,'Beef stroganoff',null,{datasetId:'usda-fndds-2021-2023',foodCode:'27100000'}),row(2,'Beef, NFS',null,{datasetId:'usda-fndds-2021-2023',foodCode:'27100001'}),row(3,'Chicken curry',null,{datasetId:'usda-fndds-2021-2023',foodCode:'27100002'})];
 const ingredients=[{foodCode:'27100000',description:'Beef stroganoff',grams:200,moistureChange:0},{foodCode:'27100001',description:'Beef, NFS',grams:200,moistureChange:0}];
 const result=recipeExpansion(rows,[],[],{items:[]},registry(),ingredients);
 assert.equal(result.items.length,1);assert.equal(result.items[0].source.recordId,'1');
 assert.equal(result.items[0].category,'recipes/regional_dishes');
});
