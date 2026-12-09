import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createPublicKey,verify,createDecipheriv,createHash} from 'node:crypto';import {inflateRawSync,gunzipSync} from 'node:zlib';import {buildEmbeddedIndex} from '../scripts/catalog/embedded-index.mjs';import {createEmbeddedCatalog} from '../src/data/embeddedCatalog.mjs';
const dir=new URL('../modules/fitmacros-catalog/ios/',import.meta.url),file=readFileSync(new URL('Resources/catalog.bin',dir)),swift=readFileSync(new URL('CatalogKeys.generated.swift',dir),'utf8'),report=JSON.parse(readFileSync(new URL('../catalog/protected-runtime-lock.json',import.meta.url),'utf8'));const key=Buffer.from(swift.match(/encryption = Data\(base64Encoded: "([^"]+)"/)[1],'base64'),pub=Buffer.from(swift.match(/signingPublic = Data\(base64Encoded: "([^"]+)"/)[1],'base64'),publicKey=createPublicKey({key:Buffer.concat([Buffer.from('302a300506032b6570032100','hex'),pub]),format:'der',type:'spki'});
function decode(bytes,secret=key){assert.equal(bytes.subarray(0,8).toString(),'FMCAT001');const signed=bytes.subarray(0,-64);assert(verify(null,signed,publicKey,bytes.subarray(-64)));const expected=bytes.readUInt32BE(8),length=bytes.readUInt32BE(12);assert.equal(bytes.length,108+length);const d=createDecipheriv('aes-256-gcm',secret,bytes.subarray(16,28));d.setAAD(bytes.subarray(0,16));d.setAuthTag(bytes.subarray(28+length,44+length));const json=inflateRawSync(Buffer.concat([d.update(bytes.subarray(28,28+length)),d.final()]));assert.equal(json.length,expected);return JSON.parse(json);}
const data=decode(file);const local=createEmbeddedCatalog(data);
test('exact artifact fingerprint and validated counts',()=>{assert.equal(createHash('sha256').update(file).digest('hex'),report.assetSha256);assert.equal(data.count,9473);assert.equal(data.barcodes.length,3047);assert.equal(local.browseDishes('').length,260);});
test('signature rejects header, ciphertext, tag, signature alteration and truncation',()=>{for(const at of [9,20,50,file.length-65,file.length-1]){const damaged=Buffer.from(file);damaged[at]^=1;assert.throws(()=>decode(damaged));}assert.throws(()=>decode(file.subarray(0,-1)));assert.throws(()=>decode(file,Buffer.alloc(32)));});
test('split native transport bounds hydration and matches local adapter',()=>{const {foods,profiles,...index}=data,byId=new Map(foods.map(f=>[f.id,f]));let calls=0,max=0;const native=createEmbeddedCatalog(index,()=>null,ids=>{calls++;max=Math.max(max,ids.length);assert(ids.length<=100);return ids.map(id=>{const f=structuredClone(byId.get(id));for(const k of ['recipe','dish'])if(f[k])for(const line of f[k].ingredients){line.profile=profiles[line.profileIndex];delete line.profileIndex;}return f;});});assert.equal(calls,0);for(const q of ['egg','potato','adobo','lye water','eggpl','potatp','Pinoy spaghetti','calamansi'])assert.deepEqual(native.search(q,{limit:30}),local.search(q,{limit:30}));assert.deepEqual(native.browseDishes(''),local.browseDishes(''));assert(max<=100);assert.deepEqual(native.detail('ph-dish-fried-egg'),local.detail('ph-dish-fried-egg'));});

test('private authoring source reproduces the exact runtime data and search index',()=>{const bytes=readFileSync(new URL('../'+report.authoringPath,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),report.authoringSha256);const authoring=JSON.parse(gunzipSync(bytes));const {postings,deletions,...master}=data;assert.deepEqual(authoring,master);const rebuilt=buildEmbeddedIndex(master.entries);assert.deepEqual(rebuilt.postings,postings);assert.deepEqual(rebuilt.deletions,deletions);});

import {buildSearchResults,hydrateSearchWindow,searchTabCounts,SEARCH_PAGE_SIZE} from '../src/domain/searchResults.mjs';
test('unified results count all indexed identities before hydrating one visible page',()=>{
 const {foods,profiles,...index}=data,byId=new Map(foods.map(f=>[f.id,f]));let hydrated=0,calls=0;
 const native=createEmbeddedCatalog(index,()=>null,ids=>{calls++;hydrated+=ids.length;return ids.map(id=>{const f=structuredClone(byId.get(id));for(const k of ['recipe','dish'])if(f[k])for(const line of f[k].ingredients){line.profile=profiles[line.profileIndex];delete line.profileIndex;}return f;});});
 const search=native.searchIndex;
 for(const [q,count] of [['Egg',294],['Fried Egg',31],['Chicken',592],['Chicken Breast',59],['Chicken Adobo',4],['Rice',500],['Pinoy spaghetti',1],['lye water',3],['zzqvxnomatch',0]]){
  const before=hydrated,results=buildSearchResults(q,[],[],[],search);
  assert.deepEqual(searchTabCounts(results),[count,0,0],q);
  assert.equal(hydrated,before);
  assert.equal(new Set(results.All.map(r=>r.identity)).size,count);
  const cache=new Map(),first=hydrateSearchWindow(search,results.All,SEARCH_PAGE_SIZE,cache);
  assert.equal(first.length,Math.min(count,SEARCH_PAGE_SIZE));
  assert.equal(hydrated-before,first.length);
  const second=hydrateSearchWindow(search,results.All,SEARCH_PAGE_SIZE*2,cache);
  assert.equal(hydrated-before,second.length);
  hydrateSearchWindow(search,results.All,SEARCH_PAGE_SIZE,cache);
  assert.equal(hydrated-before,second.length);
 }
 assert(calls>0);
});
