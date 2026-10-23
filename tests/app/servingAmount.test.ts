import test from 'node:test';
import assert from 'node:assert/strict';
import {amountTextForGrams,entryServingGrams,foodServingGrams,gramsFromAmount,
 resolveServingGrams,FALLBACK_SERVING_GRAMS} from '../../src/domain/servingAmount';
import {makeEntry} from '../../src/domain/logic';
import type {Food} from '../../src/domain/types';

const sample:Food={id:'test-portion',name:'Food',subtitle:'',source:'Source',sourceUrl:'',
 barcode:null,servingGrams:80,per100:{calories:250,protein:4}};

test('documented serving grams and honest fallback are separate from nutrient per-100g',()=>{
 assert.equal(foodServingGrams(sample),80);
 assert.equal(resolveServingGrams(undefined),FALLBACK_SERVING_GRAMS);
 assert.equal(resolveServingGrams(0),100);
 assert.equal(resolveServingGrams(NaN),100);
 assert.equal(resolveServingGrams(6000),100);
 assert.equal(gramsFromAmount('quantity',2,100),200);
 assert.equal(gramsFromAmount('weight',200,100),200);
 assert.equal(gramsFromAmount('quantity',2,80),160);
 assert.equal(amountTextForGrams('quantity',160,80),'2');
});

test('mode-switching preserves total grams and supports fractional servings',()=>{
 const grams=gramsFromAmount('quantity',2.5,80);
 assert.equal(grams,200);
 const weightAmount=Number(amountTextForGrams('weight',grams,80));
 assert.equal(gramsFromAmount('weight',weightAmount,80),200);
 const quantityAmount=Number(amountTextForGrams('quantity',grams,80));
 assert.equal(gramsFromAmount('quantity',quantityAmount,80),200);
 assert.equal(amountTextForGrams('quantity',150,100),'1.5');
});

test('new entries persist serving basis and nutrients; legacy entries do not inherit catalog revisions',()=>{
 const entry=makeEntry(sample,160,'Breakfast','2026-10-23','existing-id',777);
 assert.equal(entry.id,'existing-id');
 assert.equal(entry.servingGrams,80);
 assert.equal(entry.nutrients.calories,400);
 assert.equal(entryServingGrams(entry),80);
 const updatedCatalogFood={...sample,servingGrams:120};
 assert.equal(foodServingGrams(updatedCatalogFood),120);
 assert.equal(entryServingGrams(entry),80);
 const legacy={...entry,servingGrams:undefined};
 assert.equal(entryServingGrams(legacy),100);
 const fallback=makeEntry({...sample,servingGrams:undefined},100,'Lunch','2026-10-23','fallback',888);
 assert.equal(fallback.servingGrams,100);
});
