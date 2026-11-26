// Inspect candidate archives on the approved GitHub runner; never edit source-lock.json.
import {readFileSync,writeFileSync,mkdirSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadPinnedArchive,normalizeFood} from './normalize.mjs';
import {units} from './master.mjs';

export function candidateSources(lock,receipts){
 if(!Array.isArray(lock.datasets)||!Array.isArray(receipts)||lock.datasets.length!==receipts.length)throw Error('Incomplete acquisition receipt');
 const ids=new Set();
 return lock.datasets.map(source=>{
  if(ids.has(source.id)||!/^[a-z0-9-]+$/.test(source.id))throw Error('Invalid source identity: '+source.id);
  ids.add(source.id);
  const matching=receipts.filter(r=>r.id===source.id);
  if(matching.length!==1)throw Error('Missing or duplicate receipt: '+source.id);
  const r=matching[0];
  if(!/^[a-f0-9]{64}$/.test(r.sha256??'')||!Number.isSafeInteger(r.bytes)||r.bytes<=0)throw Error('Invalid receipt: '+source.id);
  if(source.sha256!==null&&source.sha256!==r.sha256)throw Error('Locked checksum changed: '+source.id);
  return {...source,sha256:r.sha256,bytes:r.bytes,previouslyPinned:source.sha256!==null};
 });
}
const sortedObject=map=>Object.fromEntries([...map.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0));
export function summarizeSource(raw,source){
 const ids=new Set(),dictionary=new Map(),reasons=new Map();
 const coverage=Object.fromEntries(Object.keys(units).map(key=>[key,{reported:0,zero:0,unknown:0}]));
 let missingCore=0,withPortions=0,portionCandidates=0;
 for(const item of raw){
  const row=normalizeFood(item,source);
  if(ids.has(row.recordId))throw Error('Duplicate FDC ID: '+row.recordId);
  ids.add(row.recordId);
  if(row.missingCore.length)missingCore++;
  if(row.portionCandidates.length)withPortions++;
  portionCandidates+=row.portionCandidates.length;
  for(const [key,n] of Object.entries(row.nutrients)){
   const c=coverage[key];
   if(n.amount===null){c.unknown++;const k=key+':'+n.reason;reasons.set(k,(reasons.get(k)??0)+1);}
   else{c.reported++;if(n.amount===0)c.zero++;}
  }
  for(const n of item.foodNutrients){
   if(!Number.isSafeInteger(n?.nutrient?.id))continue;
   const k=JSON.stringify([n.nutrient.id,n.nutrient.name??null,n.nutrient.unitName??null]);
   const d=dictionary.get(k)??{id:n.nutrient.id,name:n.nutrient.name??null,unit:n.nutrient.unitName??null,observations:0,loqObservations:0};
   d.observations++;if(typeof n.loq==='number'&&n.loq>0)d.loqObservations++;
   dictionary.set(k,d);
  }
 }
 if(!ids.size)throw Error('Empty source: '+source.id);
 return {datasetId:source.id,release:source.release,sha256:source.sha256,bytes:source.bytes,previouslyPinned:source.previouslyPinned,records:ids.size,missingCore,withPortions,portionCandidates,coverage,unknownReasons:sortedObject(reasons),dictionary:[...dictionary.values()].sort((a,b)=>a.id-b.id||(JSON.stringify(a)<JSON.stringify(b)?-1:JSON.stringify(a)>JSON.stringify(b)?1:0))};
}
function main(){
 const root=fileURLToPath(new URL('../../',import.meta.url));
 const staging=resolve(root,'catalog/.staging'),out=resolve(staging,'evidence');
 const lock=JSON.parse(readFileSync(resolve(root,'catalog/source-lock.json'),'utf8'));
 const receipt=JSON.parse(readFileSync(resolve(staging,'receipt.json'),'utf8'));
 const sources=candidateSources(lock,receipt);
 mkdirSync(out,{recursive:true});
 const summary=[];
 for(const source of sources){
  const path=resolve(staging,source.id+'.zip');
  if(statSync(path).size!==source.bytes)throw Error('Archive byte count mismatch: '+source.id);
  const result=summarizeSource(loadPinnedArchive(path,source),source);
  writeFileSync(resolve(out,source.id+'.json'),JSON.stringify(result,null,2)+'\n');
  const {datasetId,release,sha256,bytes,previouslyPinned,records,missingCore,withPortions,portionCandidates}=result;
  const entry={datasetId,release,sha256,bytes,previouslyPinned,records,missingCore,withPortions,portionCandidates};
  summary.push(entry);console.log(JSON.stringify(entry));
 }
 writeFileSync(resolve(out,'summary.json'),JSON.stringify({sourceCommit:process.env.GITHUB_SHA??null,status:'candidate-evidence-not-production',sources:summary},null,2)+'\n');
 console.log('All archives inspected; review evidence before committing source pins.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main();
