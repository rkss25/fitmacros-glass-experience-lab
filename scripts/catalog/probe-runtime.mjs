// Real-source feasibility only: probe IDs and descriptions are never curated identities.
import {readFileSync,writeFileSync,mkdirSync,statSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {performance} from 'node:perf_hooks';
import {normalizeArchive} from './normalize.mjs';
import {buildRuntime,searchRuntime,getRuntimeDetail,queryPlan} from './runtime.mjs';
import {searchRequest,normalizeText,hasExplicitPreparation} from './runtime-query.mjs';
const root=resolve('catalog/.staging'),out=resolve(root,'evidence');
mkdirSync(out,{recursive:true});
const lock=JSON.parse(readFileSync('catalog/source-lock.json','utf8'));
const rows=[],candidates=[],sourceSummaries=[];
for(const s of lock.datasets){
 const normalized=normalizeArchive(resolve(root,s.id+'.zip'),s);
 sourceSummaries.push({id:s.id,records:normalized.length,missingCore:normalized.filter(r=>r.missingCore.length).length,withPortions:normalized.filter(r=>r.portionCandidates.length).length,sugarAlcoholsKnown:normalized.filter(r=>r.nutrients.sugar_alcohols.amount!==null).length,caloriesKnown:normalized.filter(r=>r.nutrients.calories.amount!==null).length,totalSugarsKnown:normalized.filter(r=>r.nutrients.total_sugars.amount!==null).length});
 for(const r of normalized){
  const id='probe:'+s.id+':'+r.recordId;
  rows.push({id,kind:'food',name:r.description,preparation:/\braw\b/i.test(r.description)&&!hasExplicitPreparation(r.description)&&!/\bfrom raw\b/i.test(r.description)?'raw':null,sourceLabel:s.id,sourceUrl:'https://fdc.nal.usda.gov/food-details/'+r.recordId+'/nutrients',per100:Object.fromEntries(Object.entries(r.nutrients).map(([k,v])=>[k,v.amount]))});
  if(s.root==='SRLegacyFoods'&&['09040','01123','12061','09500'].includes(String(r.ndbNumber).padStart(5,'0')))candidates.push({ndb:String(r.ndbNumber).padStart(5,'0'),fdcId:r.recordId,description:r.description,per100:Object.fromEntries(Object.entries(r.nutrients).map(([k,v])=>[k,v.amount])),portionCandidates:r.portionCandidates});
 }
}
const json=JSON.stringify(rows);
const packedBytes=Buffer.byteLength(JSON.stringify(rows.map(r=>[r.id,r.name,r.kind,r.preparation,r.sourceLabel,r.sourceUrl,Object.values(r.per100)])));
const parseStart=performance.now();const baseline=JSON.parse(json);const jsonParseMs=performance.now()-parseStart;
const first=resolve(root,'runtime-probe.db'),second=resolve(root,'runtime-probe-repro.db');
for(const p of [first,second])rmSync(p,{force:true});
const db=buildRuntime(first,rows);
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const other=buildRuntime(second,[...rows].reverse());other.close();
if(hash(first)!==hash(second))throw Error('Runtime build is not deterministic');
const queries=['egg','chicken breast','breast chicken','rice','olive oil','milk','apple','tomato','chikcen breast','zzxqnotfound'];
const results=queries.map(q=>{
 const r=searchRuntime(db,q,{limit:30});
 const t=performance.now();for(let i=0;i<20;i++)searchRuntime(db,q,{limit:30});const sqlMs=(performance.now()-t)/20;
 const req=searchRequest(q);const start=performance.now();
 for(let i=0;i<20;i++)baseline.filter(x=>req.words.every(w=>normalizeText(x.name).split(' ').some(t=>t.startsWith(w)))).slice(0,30);
 return {query:q,results:r.rows.length,corrected:r.corrected,top:r.rows.slice(0,3).map(x=>x.name),sqliteMeanMs:sqlMs,jsonScanMeanMs:(performance.now()-start)/20};
});
const result=q=>results.find(r=>r.query===q);
if(!normalizeText(result('egg').top[0]).split(' ').includes('egg')||!(/^milk(?: |$)/.test(normalizeText(result('milk').top[0])))||!result('chikcen breast').corrected||result('zzxqnotfound').results!==0)throw Error('Real-source relevance regression');
const sample=rows.find(r=>/egg, whole, raw/i.test(r.name))??rows[0];
const detail=getRuntimeDetail(db,sample.id);
if(Object.keys(detail.per100).length!==37)throw Error('Probe detail contract mismatch');
const report={status:'source-record-probe-not-curated-or-native',commit:process.env.GITHUB_SHA??null,records:rows.length,sourceSummaries,sqliteBytes:statSync(first).size,comparableJsonBytes:Buffer.byteLength(json),comparablePackedJsonBytes:packedBytes,jsonParseMs,deterministicSha256:hash(first),results,queryPlan:queryPlan(db,'egg'),sample:detail,legacySeedCandidates:candidates};
db.close();rmSync(first);rmSync(second);
writeFileSync(resolve(out,'runtime-probe.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
