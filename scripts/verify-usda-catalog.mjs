import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const manifest=JSON.parse(readFileSync('src/data/usda-coverage.generated.json','utf8'));
const bytes=readFileSync('src/data/usda-bundled.generated.json');
const rows=JSON.parse(bytes);
assert.ok(rows.length>=10000,'USDA catalog must be substantial');
assert.equal(rows.length,manifest.recordCount);
assert.equal(createHash('sha256').update(bytes).digest('hex'),manifest.sha256);
const ids=new Set();
for(const [id,name,source,values] of rows){
 assert.ok(Number.isSafeInteger(id)&&!ids.has(id),'USDA FDC ID unique');ids.add(id);
 assert.ok(name.length>0&&name.length<186);
 assert.ok([0,1].includes(source));
 assert.equal(values.length,37,'37 nutrient slots');
 for(const v of values)assert.ok(v===null||typeof v==='number'&&Number.isFinite(v)&&v>=0);
 for(const i of [0,1,2,3])assert.equal(typeof values[i],'number','complete calories/macros');
}
assert.ok(rows.some(r=>r[2]===1)&&rows.some(r=>r[2]===0));
assert.equal(manifest.coverage.added_sugars,0);
assert.equal(manifest.coverage.net_carbs,0);
console.log('PASS official USDA catalog '+rows.length+' records, checksum, IDs, 37 keys, provenance');
