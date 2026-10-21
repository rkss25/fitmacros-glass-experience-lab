import assert from 'node:assert/strict';
import {test} from 'node:test';
import {generateDemoHistory} from '../../src/data/demoHistory';
import {makeNutrients} from '../../src/domain/logic';
import type {Food} from '../../src/domain/types';

const nutrition:Food={
 id:'fixture-food',name:'Fixture food',subtitle:'test only',source:'test-fixture',sourceUrl:'',
 barcode:null,per100:{calories:120,protein:10,carbohydrates:15,total_fat:3,water:null}
};
test('365-day demo history excludes today, repeats deterministically and preserves missing nutrients',()=>{
 const a=generateDemoHistory('2026-10-20',[nutrition]);
 const b=generateDemoHistory('2026-10-20',[nutrition]);
 assert.deepEqual(a,b);
 assert.equal(a.every(e=>e.date<'2026-10-20'&&e.id.startsWith('demo-history-')),true);
 assert.equal(a.length>700,true);
 assert.equal(a.some(e=>e.nutrients.water===null),true);
 assert.deepEqual(a[0]?.nutrients,makeNutrients(nutrition,a[0]!.grams));
});
