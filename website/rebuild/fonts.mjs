// Website-only, self-hosted font owner. No runtime requests to a font provider.
import {readFile,realpath} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import {createHash} from 'node:crypto';
const allowed=new Set(['Work Sans','Manrope']);
const validPath=(value,ext)=>typeof value==='string'&&new RegExp('^assets/fonts/[a-z0-9_-]+\\.'+ext+'$').test(value);
export async function validateFonts(records=[],required=[],root,mode){
 if(!Array.isArray(records)||!Array.isArray(required)||required.some(x=>!allowed.has(x)))throw new Error('Invalid font registry');
 const out=new Map(),families=new Set(),rules=[],keys=new Set();
 const read=async path=>{const base=await realpath(root),actual=await realpath(resolve(base,path));if(!actual.startsWith(base+sep))throw new Error('Font escapes source root');return readFile(actual);};
 for(const f of records){
  if(!allowed.has(f.family)||!validPath(f.file,'woff2')||!validPath(f.licenseFile,'txt')||!/^\d{3}(?: \d{3})?$/.test(f.weight??'')||!['normal','italic'].includes(f.style)||!/^SIL Open Font License 1\.1$/.test(f.license??'')||!/^https:\/\//.test(f.source??'')||!/^([a-f0-9]{64})$/.test(f.sha256??''))throw new Error('Invalid self-hosted font record');
  const key=f.family+':'+f.style+':'+f.weight;if(keys.has(key)||out.has(f.file))throw new Error('Duplicate font record');keys.add(key);
  const bytes=await read(f.file),license=await read(f.licenseFile);if(bytes.length<48||bytes.toString('ascii',0,4)!=='wOF2'||createHash('sha256').update(bytes).digest('hex')!==f.sha256||!license.toString('utf8').includes('SIL OPEN FONT LICENSE'))throw new Error('Font bytes or license evidence invalid: '+f.family);
  families.add(f.family);out.set(f.file,bytes);out.set(f.licenseFile,license);rules.push(`@font-face{font-family:"${f.family}";src:url("/${f.file}") format("woff2");font-style:${f.style};font-weight:${f.weight};font-display:swap}`);
 }
 if(mode!=='preview')for(const name of required)if(!families.has(name))throw new Error('Required self-hosted font missing: '+name);
 return {files:out,css:rules.join('\n')};
}
