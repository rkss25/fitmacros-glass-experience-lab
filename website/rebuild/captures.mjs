import {createHash} from 'node:crypto';

export const captureKeys = ['logs','confirm-food','insights','library'];

export function webpDimensions(bytes) {
 const invalid=()=>{throw new Error('Malformed or unsupported still WebP');};
 if(bytes.length<20 || bytes.toString('ascii',0,4)!=='RIFF' ||
    bytes.toString('ascii',8,12)!=='WEBP' || bytes.readUInt32LE(4)!==bytes.length-8) invalid();
 let canvas, image;
 for(let offset=12;offset<bytes.length;){
  if(offset+8>bytes.length) invalid();
  const type=bytes.toString('ascii',offset,offset+4), size=bytes.readUInt32LE(offset+4);
  const start=offset+8, end=start+size, next=end+(size%2);
  if(next>bytes.length || (size%2 && bytes[end]!==0)) invalid();
  if(type==='VP8X'){
   if(offset!==12 || size!==10 || (bytes[start]&2)) invalid();
   canvas=[1+bytes.readUIntLE(start+4,3),1+bytes.readUIntLE(start+7,3)];
  }else if(type==='VP8 '){
   if(image || size<=10 || (bytes[start]&1) ||
      bytes.toString('hex',start+3,start+6)!=='9d012a') invalid();
   image=[bytes.readUInt16LE(start+6)&0x3fff,bytes.readUInt16LE(start+8)&0x3fff];
  }else if(type==='VP8L'){
   if(image || size<=5 || bytes[start]!==0x2f) invalid();
   const bits=bytes.readUInt32LE(start+1);
   if(bits>>>29) invalid();
   image=[1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];
  }else if(type==='ANIM'||type==='ANMF'){
   invalid();
  }
  offset=next;
 }
 if(!image?.every(n=>n>0) || (canvas && image.some((n,i)=>n!==canvas[i]))) invalid();
 return image;
}

export async function validateCaptures(manifest,read){
 if(!manifest || typeof manifest!=='object' || Array.isArray(manifest) ||
    Object.keys(manifest).length!==captureKeys.length) throw new Error('Expected four capture records');
 const files=new Set(), hashes=new Set();
 const captures=new Map();
 let baseline;
 for(const key of captureKeys){
  const item=manifest[key];
  const nonempty=value=>typeof value==='string'&&value.trim().length>0;
  if(!item || typeof item.file!=='string'||!/^[a-z0-9-]+\.webp$/.test(item.file) ||
     typeof item.revision!=='string'||!/^[a-f0-9]{40}$/.test(item.revision) ||
     !Number.isSafeInteger(item.width)||!Number.isSafeInteger(item.height)||item.width<320||item.height<=item.width||
     !nonempty(item.alt)||!nonempty(item.device)||!nonempty(item.appearance)) throw new Error('Invalid capture record: '+key);
  const session=[item.revision,item.device,item.appearance];
  baseline??=session;
  if(session.some((value,index)=>value!==baseline[index])) throw new Error('Capture session mismatch: '+key);
  if(files.has(item.file)) throw new Error('Repeated capture filename: '+key);
  const bytes=await read(item.file);
  if(bytes.length<5000||bytes.length>550000) throw new Error('Invalid capture file size: '+key);
  const [width,height]=webpDimensions(bytes);
  if(width!==item.width||height!==item.height) throw new Error('Capture dimensions do not match manifest: '+key);
  const hash=createHash('sha256').update(bytes).digest('hex');
  if(hashes.has(hash)) throw new Error('Repeated capture content: '+key);
  files.add(item.file);
  hashes.add(hash);
  captures.set(key,{...item,bytes});
 }
 return captures;
}
