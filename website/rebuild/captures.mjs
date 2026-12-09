// Evolved canonical media owner: no requirement for authentic device captures.
import {createHash} from 'node:crypto';
import {readFile,realpath} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
export function webpDimensions(bytes) {
 const invalid=()=>{throw new Error('Malformed or unsupported still WebP');};
 if(bytes.length<20 || bytes.toString('ascii',0,4)!=='RIFF' || bytes.toString('ascii',8,12)!=='WEBP' || bytes.readUInt32LE(4)!==bytes.length-8) invalid();
 let canvas,image;
 for(let offset=12;offset<bytes.length;){
  if(offset+8>bytes.length) invalid();
  const type=bytes.toString('ascii',offset,offset+4),size=bytes.readUInt32LE(offset+4),start=offset+8,end=start+size,next=end+(size%2);
  if(next>bytes.length || (size%2 && bytes[end]!==0)) invalid();
  if(type==='VP8X'){
   if(offset!==12 || size!==10 || (bytes[start]&2)) invalid();
   canvas=[1+bytes.readUIntLE(start+4,3),1+bytes.readUIntLE(start+7,3)];
  }else if(type==='VP8 '){
   if(image || size<=10 || (bytes[start]&1) || bytes.toString('hex',start+3,start+6)!=='9d012a') invalid();
   image=[bytes.readUInt16LE(start+6)&0x3fff,bytes.readUInt16LE(start+8)&0x3fff];
  }else if(type==='VP8L'){
   if(image || size<=5 || bytes[start]!==0x2f) invalid();
   const bits=bytes.readUInt32LE(start+1);if(bits>>>29) invalid();
   image=[1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];
  }else if(type==='ANIM'||type==='ANMF') invalid();
  offset=next;
 }
 if(!image?.every(n=>n>0) || (canvas && image.some((n,i)=>n!==canvas[i]))) invalid();return image;
}
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
export function safeAssetPath(file){return typeof file==='string'&&/^assets\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.webp$/.test(file);}
export async function readLocalAsset(root,file){
 if(!safeAssetPath(file)) throw new Error('Asset path must be a local WebP: '+file);
 const base=await realpath(root),actual=await realpath(resolve(base,file));
 if(!actual.startsWith(base+sep)) throw new Error('Asset escapes root');return readFile(actual);
}
export async function validateMedia(records,read,{requireDecode=false}={}){
 if(!Array.isArray(records)) throw new Error('Media records must be an array');
 const result=new Map(),files=new Set(),hashes=new Set();
 for(const item of records){
  if(!item||!nonempty(item.id)||result.has(item.id)||!['mockup','editorial','marketing','decorative'].includes(item.kind)||!nonempty(item.section)||!nonempty(item.rights)||!nonempty(item.alt)||!safeAssetPath(item.file)||!Number.isSafeInteger(item.width)||!Number.isSafeInteger(item.height)||item.width<=0||item.height<=0) throw new Error('Invalid media record: '+item?.id);
  if(item.kind==='mockup'&&(!/^[a-f0-9]{40}$/.test(item.sourceRevision??'')||!['ios','android'].includes(item.platform)||!nonempty(item.sourceState))) throw new Error('Mockup source evidence missing: '+item.id);
  const check=async variant=>{
   if(!safeAssetPath(variant.file)||!Number.isSafeInteger(variant.width)||!Number.isSafeInteger(variant.height)||variant.width<=0||variant.height<=0)throw new Error('Invalid media variant: '+item.id);
   const bytes=await read(variant.file);if(!Buffer.isBuffer(bytes)||bytes.length===0||bytes.length>2_000_000)throw new Error('Invalid media size: '+item.id);
   const [width,height]=webpDimensions(bytes);if(width!==variant.width||height!==variant.height)throw new Error('Media dimensions mismatch: '+item.id);
   const hash=createHash('sha256').update(bytes).digest('hex');
   if(files.has(variant.file)||hashes.has(hash))throw new Error('Duplicate media: '+item.id);
   if(requireDecode&&(!variant.decodeEvidence||variant.decodeEvidence.sha256!==hash||variant.decodeEvidence.width!==width||variant.decodeEvidence.height!==height||!nonempty(variant.decodeEvidence.decoder)))throw new Error('Missing or stale decode evidence: '+item.id);
   files.add(variant.file);hashes.add(hash);return {...variant,bytes,hash};
  };
  const primary=await check(item),variants=[];
  if(item.variants!==undefined&&!Array.isArray(item.variants))throw new Error('Invalid media variants: '+item.id);
  for(const v of item.variants??[]){if(v.width>=item.width||Math.abs(v.width*item.height-v.height*item.width)>item.width||variants.some(x=>x.width===v.width))throw new Error('Invalid responsive variant dimensions: '+item.id);variants.push(await check(v));}
  result.set(item.id,{...primary,variants:variants.sort((a,b)=>a.width-b.width)});
 }
 return result;
}
