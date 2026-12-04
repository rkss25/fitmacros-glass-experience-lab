import assert from 'node:assert/strict';
import test from 'node:test';
import {captureKeys,validateCaptures,webpDimensions} from './captures.mjs';

// Header fixtures exercise the parser, not the browser decoder.
function image(seed,{width=390,height=844,lossless=false}={}){
 const data=Buffer.alloc(5040);
 data.write('RIFF',0);
 data.writeUInt32LE(data.length-8,4);
 data.write('WEBP',8);
 data.write(lossless?'VP8L':'VP8 ',12);
 data.writeUInt32LE(data.length-20,16);
 if(lossless){
  data[20]=0x2f;
  data.writeUInt32LE((width-1)|((height-1)<<14),21);
 }else{
  data.set([0x9d,0x01,0x2a],23);
  data.writeUInt16LE(width,26);
  data.writeUInt16LE(height,28);
 }
 data[30]=seed;
 return data;
}
const make=()=>Object.fromEntries(captureKeys.map((key,i)=>[key,{file:key+'.webp',revision:'a'.repeat(40),
 width:390,height:844,alt:key,device:'iPhone',appearance:'light',seed:i}]));
const fixtureReader=manifest=>async filename=>image(Object.values(manifest).find(item=>item.file===filename).seed);

test('accepts distinct still payload headers from one pinned session',async()=>{
 const manifest=make();
 assert.equal((await validateCaptures(manifest,fixtureReader(manifest))).size,4);
 assert.deepEqual(webpDimensions(image(0,{lossless:true})),[390,844]);
});

test('rejects a missing, null or incomplete manifest',async()=>{
 for(const value of [null,{}, {logs:make().logs}]) await assert.rejects(validateCaptures(value,()=>{}),/four capture records/);
});

test('rejects duplicate filenames and duplicate contents under another name',async()=>{
 const manifest=make();
 manifest.insights.file=manifest.logs.file;
 await assert.rejects(validateCaptures(manifest,fixtureReader(manifest)),/Repeated capture filename/);
 manifest.insights.file='insights.webp';
 manifest.insights.seed=manifest.logs.seed;
 await assert.rejects(validateCaptures(manifest,fixtureReader(manifest)),/Repeated capture content/);
});

test('rejects mixed revision, device and appearance',async()=>{
 for(const [field,value] of [['revision','b'.repeat(40)],['device','another iPhone'],['appearance','dark']]){
  const manifest=make();
  manifest.library[field]=value;
  await assert.rejects(validateCaptures(manifest,fixtureReader(manifest)),/Capture session mismatch/);
 }
});

test('rejects a bare signature, a truncated chunk, and a wrong manifest size',async()=>{
 const manifest=make(),data=image(0);
 const signature=Buffer.from(data);
 signature.fill(0,12);
 assert.throws(()=>webpDimensions(signature),/Malformed/);
 const truncated=data.subarray(0,data.length-1);
 assert.throws(()=>webpDimensions(truncated),/Malformed/);
 manifest.logs.width=400;
 await assert.rejects(validateCaptures(manifest,fixtureReader(manifest)),/dimensions do not match/);
});
