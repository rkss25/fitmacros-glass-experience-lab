import test from 'node:test';
import assert from 'node:assert/strict';
import {validateMedia,webpDimensions,safeAssetPath} from './captures.mjs';
// A genuinely encoded 32x48 lossless WebP, not fabricated header bytes.
export const bytes=Buffer.from('UklGRhwAAABXRUJQVlA4TA8AAAAvH8ALAAcQ/Y/+ByKi/wEA','base64');
const record={id:'CAP-TEST',kind:'mockup',section:'test only',rights:'Synthetic test fixture',alt:'Test image',file:'assets/test.webp',width:32,height:48,platform:'ios',sourceRevision:'a'.repeat(40),sourceState:'source-only'};
test('still WebP and source mockup pass header and metadata checks',async()=>{assert.deepEqual(webpDimensions(bytes),[32,48]);assert.equal((await validateMedia([record],async()=>bytes)).size,1)});
test('rejects truncated corrupt image and wrong dimensions',async()=>{assert.throws(()=>webpDimensions(bytes.subarray(0,-1)),/Malformed/);assert.throws(()=>webpDimensions(Buffer.from('not webp')),/Malformed/);await assert.rejects(validateMedia([{...record,width:33}],async()=>bytes),/dimensions/)});
test('rejects remote, escaping and unsafe paths',async()=>{for(const file of ['https://example.com/a.webp','assets/../a.webp','/assets/a.webp','assets/a.png','assets/%2e%2e/a.webp']){assert.equal(safeAssetPath(file),false);await assert.rejects(validateMedia([{...record,file}],async()=>bytes),/Invalid media/)}});
test('requires rights, alt and mockup source metadata',async()=>{for(const key of ['rights','alt','sourceRevision','sourceState','platform'])await assert.rejects(validateMedia([{...record,[key]:''}],async()=>bytes),/Invalid media|source evidence/)});
test('rejects duplicate id, path and content',async()=>{for(const r of [record,{...record,id:'CAP-2'},{...record,id:'CAP-2',file:'assets/other.webp'}])await assert.rejects(validateMedia([record,r],async()=>bytes),/Duplicate|Invalid media/)});
test('rejects missing required local file',async()=>{await assert.rejects(validateMedia([record],async()=>{throw new Error('ENOENT')}),/ENOENT/)});
