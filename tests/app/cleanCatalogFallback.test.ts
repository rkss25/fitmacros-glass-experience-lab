import test from 'node:test';
import assert from 'node:assert/strict';
import {legacyCatalog,searchUsdaFallback,withUsdaFallback} from '../../src/data/legacyCatalogAccess';
import {catalogResultLabel,COLLIDING_ID,HISTORICAL_ID} from '../../src/domain/catalogReference';
import type {CatalogAccess} from '../../src/data/catalogAccess';

const indexed:Omit<CatalogAccess,'demoFoods'>={
 version:'fixture-clean-v5',count:1,curated:true,
 search:(query,opts)=>query==='banana'&&!opts?.offset?[banana()]:[],
 detail:()=>null,historical:legacyCatalog.historical,barcode:()=>null,
};
const banana=()=>({...legacyCatalog.demoFoods()[0]!,id:'clean-banana',resultQualifier:'Fresh',catalogVersion:indexed.version});

test('indexed results stay first; later pages do not silently switch to USDA',()=>{
 const access=withUsdaFallback(indexed);
 assert.deepEqual(access.search('banana').map(x=>x.id),['clean-banana']);
 assert.deepEqual(access.search('banana',{offset:1,limit:1}),[]);
 const hits=access.search('cheerios',{kind:'food',limit:5});
 assert.ok(hits.some(x=>x.id==='usda-cheerios-2738636'));
 assert.ok(hits.every(x=>x.catalogVersion==='legacy'&&x.source.includes('USDA')&&x.resultQualifier===''&&catalogResultLabel(x)===x.name));
 assert.deepEqual(access.search('cheerios',{kind:'recipe'}),[]);
 assert.deepEqual(access.search('',{kind:'food'}),[]);
 assert.deepEqual(searchUsdaFallback('milk',{limit:0}),[]);
 assert.equal(access.barcode('016000275263')?.id,'usda-cheerios-2738636');
});

test('exact historical lookup and demo seeds remain separate from canonical search',()=>{
 const a=withUsdaFallback(indexed);
 assert.deepEqual(a.demoFoods().slice(0,2).map(x=>x.id),['usda-banana-9040','usda-egg-1123']);
 const historic=a.historical(HISTORICAL_ID);
 assert.equal(historic?.id,HISTORICAL_ID);
 assert.equal(historic?.per100.protein,12.56);
 assert.equal(historic?.catalogVersion,'legacy');
 assert.ok(!a.search('egg',{kind:'food'}).some(x=>x.id===COLLIDING_ID));
 assert.equal(catalogResultLabel(banana()),'Banana, Fresh');
});
