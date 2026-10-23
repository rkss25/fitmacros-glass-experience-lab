import test from 'node:test';
import assert from 'node:assert/strict';
import {amountTextForGrams,entryServingGrams,foodServingGrams,gramsFromAmount,
 defaultLogAmount,foodMeasureUnit,measuredToGrams,gramsToMeasured,numberText,
 resolveServingGrams,FALLBACK_SERVING_GRAMS} from '../../src/domain/servingAmount';
import {makeEntry} from '../../src/domain/logic';
import {libraryInterpret} from '../../src/domain/smartLog';
import {foodCatalog} from '../../src/data/catalog';
import type {Food} from '../../src/domain/types';

const sample:Food={id:'test-portion',name:'Food',subtitle:'',source:'Source',sourceUrl:'',
 barcode:null,servingGrams:80,per100:{calories:250,protein:4}};

test('optional fitmacros quantity basis is separate from nutrient per-100g',()=>{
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

test('fitmacros mass/volume defaults never infer portion or density from source basis',()=>{
 const egg:Food={...sample,quantityGrams:50,defaultLogAmount:50,measureUnit:'g',servingGrams:undefined};
 assert.equal(defaultLogAmount(egg),50);
 assert.equal(foodMeasureUnit(egg),'g');
 assert.equal(foodServingGrams(egg),50);
 const logged=makeEntry(egg,50,'Breakfast','2026-10-23','curated-egg',123);
 assert.equal(logged.quantityGrams,50);
 assert.equal(logged.measureUnit,'g');
 assert.equal(logged.grams,50);
 assert.equal(logged.nutrients.calories,125);
 assert.equal(measuredToGrams(2,'g'),2);
 const milk:Food={...sample,measureUnit:'mL',gramsPerMl:1.03,defaultLogAmount:250};
 assert.equal(foodMeasureUnit(milk),'mL');
 assert.equal(defaultLogAmount(milk),250);
 assert.equal(measuredToGrams(250,'mL',milk.gramsPerMl),257.5);
 assert.equal(gramsToMeasured(257.5,'mL',milk.gramsPerMl),250);
 assert.ok(Number.isNaN(measuredToGrams(250,'mL')));
 assert.ok(Number.isNaN(gramsToMeasured(250,'mL')));
 assert.equal(numberText(50.123456789),'50.123457');
});

test('library interpretation respects fitmacros curated Egg default and optional count',()=>{
 const plain=libraryInterpret('egg',foodCatalog);
 assert.equal(plain.status,'matched');
 assert.equal(plain.items[0]?.food.id,'fitmacros-egg-raw');
 assert.equal(plain.items[0]?.grams,50);
 const counted=libraryInterpret('two eggs',foodCatalog);
 assert.equal(counted.status,'matched');
 assert.equal(counted.items[0]?.food.id,'fitmacros-egg-raw');
 assert.equal(counted.items[0]?.grams,100);
});
