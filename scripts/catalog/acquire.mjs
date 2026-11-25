// Explicit source staging; never called by npm install or runtime.
import {readFile,mkdir,writeFile,rename,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const lock=JSON.parse(await readFile(new URL('../../catalog/source-lock.json',import.meta.url),'utf8'));
const dir=resolve('catalog/.staging');
const args=process.argv.slice(2);
if(args.length!==1||!['--stage','--verify'].includes(args[0]))throw Error('Use --stage to acquire candidates, or --verify for pinned sources');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
if(args[0]==='--verify'){
 for(const s of lock.datasets){
  if(!/^[a-f0-9]{64}$/.test(s.sha256??''))throw Error('Unpinned archive: '+s.id);
  const actual=hash(await readFile(resolve(dir,s.id+'.zip')));
  if(actual!==s.sha256)throw Error('Checksum mismatch: '+s.id);
 }
 console.log('PASS all staged archives match pinned SHA-256 values');
}else{
 await mkdir(dir,{recursive:true});
 const receipts=[];
 for(const s of lock.datasets){
  if(!/^[a-z0-9-]+$/.test(s.id)||!s.url.startsWith('https://fdc.nal.usda.gov/fdc-datasets/'))throw Error('Unexpected source: '+s.id);
  const response=await fetch(s.url,{signal:AbortSignal.timeout(180000)});
  if(!response.ok)throw Error(s.id+' HTTP '+response.status);
  const bytes=Buffer.from(await response.arrayBuffer());
  if(bytes.length<4||bytes.readUInt32LE(0)!==0x04034b50)throw Error('Not a ZIP archive: '+s.id);
  const sha256=hash(bytes);
  if(s.sha256!==null&&s.sha256!==sha256)throw Error('Checksum mismatch: '+s.id);
  const out=resolve(dir,s.id+'.zip'),tmp=out+'.tmp';
  try{await writeFile(tmp,bytes);await rename(tmp,out);}finally{await unlink(tmp).catch(()=>{});}
  receipts.push({id:s.id,sha256,bytes:bytes.length});
 }
 await writeFile(resolve(dir,'receipt.json'),JSON.stringify(receipts,null,2)+'\n');
 console.log('Staged candidate archives; inspect and approve SHA-256 pins before production use.');
}
