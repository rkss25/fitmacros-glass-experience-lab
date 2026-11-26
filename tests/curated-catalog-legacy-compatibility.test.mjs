import test from 'node:test';
import assert from 'node:assert/strict';
import {legacyDecoderSource} from '../scripts/catalog/legacy-compatibility.mjs';
import {units} from '../scripts/catalog/master.mjs';
test('historical decoder preserves exact existing nutrient order and reads original packed rows',()=>{
 const types="export const nutrientKeys = ["+Object.keys(units).map(k=>"'"+k+"'").join(',')+"] as const;";
 const source="import packedRows from './usda-bundled.generated.json';\nimport {nutrientKeys} from '../domain/types';\nimport type {Food} from '../domain/types';\nexport const rows:Food[]=packedRows;\nexport const keys=nutrientKeys;";
 const code=legacyDecoderSource(source,types,'/test/packed.json');assert.ok(code.includes('/test/packed.json'));assert.ok(code.includes(JSON.stringify(Object.keys(units))));assert.ok(!code.includes("from '../domain/types'"));
 assert.throws(()=>legacyDecoderSource(source,types.replace("'calories'","'wrong'"),'/test/packed.json'),/order mismatch/);
 assert.throws(()=>legacyDecoderSource(source.replace('import packedRows','import otherRows'),types,'/test/packed.json'),/imports changed/);
});
