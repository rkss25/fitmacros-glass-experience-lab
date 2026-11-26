import test from 'node:test';
import assert from 'node:assert/strict';
import {units} from '../scripts/catalog/master.mjs';
import {compileMeals} from '../scripts/catalog/curate-meals.mjs';
const profile=(cal,prot,unknown=false)=>Object.fromEntries(Object.keys(units).map(k=>[k,{amount:k==='calories'?cal:k==='protein'?prot:k==='iron'&&unknown?null:0}]));
const f={id:'food',name:'Milk',source:{datasetId:'fixture',recordId:'1',nutrients:profile(60,3,true)},measureUnit:'mL',gramsPerMl:1.03,densityEvidence:{basis:'fixture'}};
const r={id:'recipe',name:'Finished dish',source:{datasetId:'fixture',recordId:'2',nutrients:profile(200,10)},components:[{id:'food',grams:999}]};
const item={id:'meal',identityKey:'m',name:'Milk and finished dish',category:'meals/test',aliases:[],components:[{id:'food',amount:100,unit:'mL'},{id:'recipe',amount:100,unit:'g'}]};
const registry={identities:[{id:'meal',identityKey:'m',kind:'meal',status:'reserved'}]},taxonomy={families:{meals:['test']}};
const compile=(i=item,food=f)=>compileMeals({schemaVersion:1,method:'fitmacros-authored-assembled-meal',items:[i]},[food],[r],registry,taxonomy)[0];
test('meal uses edible gram weights and finished recipes once; missing nutrients remain unknown',()=>{
 const m=compile();assert.equal(m.defaultAmount,203);assert.equal(m.components[0].grams,103);
 assert.ok(Math.abs(m.per100.calories-(60*103+200*100)/203)<1e-12);
 assert.ok(Math.abs(m.per100.protein-(3*103+10*100)/203)<1e-12);
 assert.equal(m.per100.iron,null);assert.equal(m.per100.carbohydrates,0);
});
test('reject duplicate, missing, recursive, invalid mass and unverified volume',()=>{
 for(const components of [[item.components[0],item.components[0]],[item.components[0],{id:'meal',amount:100,unit:'g'}],[item.components[0],{id:'absent',amount:100,unit:'g'}],[item.components[0],{id:'recipe',amount:0,unit:'g'}],[item.components[0],{id:'recipe',amount:100,unit:'mL'}]])assert.throws(()=>compile({...item,components}));
 assert.throws(()=>compile(item,{...f,densityEvidence:null}),/volume conversion/);
});
