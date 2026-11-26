// Explicit CL-1 candidate build; GitHub Actions acquisition/processing only.
// No runtime installation, generated file commits, or automatic production promotion.
import {readFileSync,writeFileSync,mkdirSync,readdirSync,statSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {loadPinnedArchive,normalizeFood} from './normalize.mjs';
import {createMaster,rebuildSearch,units} from './master.mjs';
import {validateReleaseMaster,masterRuntimeRecords} from './release-master.mjs';
import {curateFoods,populateFoodMaster,sourceKey} from './curate-foods.mjs';
import {resolveReviewedProposals} from './reviewed-proposals.mjs';
import {buildRuntime,getRuntimeDetail,searchRuntime,queryPlan} from './runtime.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const write=(p,v)=>writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const staging=resolve('catalog/.staging'),out=resolve(staging,'evidence/cl1b');
rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
const lock=read('catalog/source-lock.json'),registry=read('catalog/identity-registry.json'),taxonomy=read('catalog/taxonomy.json');
const batches=readdirSync('catalog/curation').filter(n=>/^foods-.*\.json$/.test(n)).sort().map(name=>({name,sha256:hash('catalog/curation/'+name),...read('catalog/curation/'+name)}));
if(!batches.length||batches.some(b=>b.schemaVersion!==1||!Array.isArray(b.items)))throw Error('Missing/invalid curation batches');
const rows=[],inventory=[],seen=new Set();
for(const s of lock.datasets){
 for(const raw of loadPinnedArchive(resolve(staging,s.id+'.zip'),s)){
  const r=normalizeFood(raw,s),key=sourceKey(r.datasetId,r.recordId);
  if(seen.has(key))throw Error('Duplicate source identity '+key);
  seen.add(key);rows.push(r);
  inventory.push({datasetId:r.datasetId,recordId:r.recordId,description:r.description,ndbNumber:r.ndbNumber,foodCode:r.foodCode,sourceCategory:typeof raw.foodCategory==='string'?raw.foodCategory:raw.foodCategory?.description??null,missingCore:r.missingCore,portions:r.portionCandidates});
 }
}
const proposals=batches.flatMap(b=>resolveReviewedProposals(b,rows,lock));
const options={lock,registry,taxonomy};
const {selected,pending}=curateFoods(proposals,rows,options);
if(!selected.length)throw Error('No source-backed candidate foods');
const activeIds=new Set(selected.map(f=>f.id)),used=new Set(selected.map(f=>sourceKey(f.source.datasetId,f.source.recordId)));
const candidateRegistry={...registry,identities:registry.identities.map(r=>activeIds.has(r.id)?{...r,status:'active'}:r)};
const masterOptions={...options,registry:candidateRegistry};
const masterPath=resolve(out,'candidate-master.db'),runtimePath=resolve(out,'candidate-runtime.db');
const master=createMaster(masterPath);
populateFoodMaster(master,selected,masterOptions);rebuildSearch(master);
const issues=validateReleaseMaster(master,masterOptions);
if(issues.length)throw Error('Candidate master validation: '+JSON.stringify(issues));
const records=masterRuntimeRecords(master,masterOptions);
master.exec('vacuum');master.close();
const version='cl1b-candidate-v2';
const db=buildRuntime(runtimePath,records,{mode:'curated',version});
for(const f of selected){
 const detail=getRuntimeDetail(db,f.id);
 if(!detail||detail.name!==f.name||detail.defaultLogAmount!==f.defaultAmount||detail.measureUnit!==f.measureUnit||detail.gramsPerMl!==f.gramsPerMl||Object.keys(detail.per100).length!==37||Object.keys(units).some(k=>detail.per100[k]!==f.source.nutrients[k].amount))throw Error('Candidate round-trip mismatch '+f.id);
 for(const a of f.aliases)if(!searchRuntime(db,a,{limit:100}).rows.some(r=>r.id===f.id))throw Error('Candidate alias not retrievable '+f.id+' '+a);
}
const checks=['egg','eggs','banana','almonds','aubergine','brinjal','chikcen breast','rice','red delicious apple','milk','olive oil','ampalaya','kangkong','malunggay','saluyot','guyabano','jamun','urad','masoor dal','patis','shoyu','roti','tahini','fuji apple','wild atlantic salmon','silverbeet','zzxqnotfound'].map(query=>({query,...(()=>{const r=searchRuntime(db,query,{limit:10});return {corrected:r.corrected,results:r.rows.map(x=>({id:x.id,name:x.name,preparation:x.preparation,variety:x.variety,defaultAmount:x.default_amount}))};})()}));
if(checks.find(x=>x.query==='zzxqnotfound').results.length)throw Error('Unexpected unmatched search result');
const requiredSearch={'egg':'Egg','eggs':'Egg','brinjal':'Eggplant','chikcen breast':'Chicken Breast','ampalaya':'Bitter Gourd','kangkong':'Water Spinach','malunggay':'Moringa Leaves','saluyot':'Jute Leaves','guyabano':'Soursop','jamun':'Java Plum','urad':'Black Gram','masoor dal':'Red Lentil','patis':'Fish Sauce','shoyu':'Soy Sauce','roti':'Roti','tahini':'Tahini','fuji apple':'Apple','wild atlantic salmon':'Salmon','silverbeet':'Swiss Chard'};
for(const [query,name] of Object.entries(requiredSearch)){
 const check=checks.find(x=>x.query===query);
 if(check?.results[0]?.name!==name)throw Error('Curated search relevance regression '+query+': '+JSON.stringify(check));
}
if(!checks.find(x=>x.query==='chikcen breast').corrected)throw Error('Typo fallback regression');
const regionalReview=read('catalog/coverage-gaps.json');
const regionalCoverage=regionalReview.regions.map(r=>({region:r.region,scope:'illustrative ingredient/alias availability, not national composition or complete coverage',queries:(r.queries??[]).map(query=>({query,results:searchRuntime(db,query,{limit:5}).rows.map(x=>({id:x.id,name:x.name,variety:x.variety}))})),remaining:r.remaining??[]}));
const plan=queryPlan(db,'egg');db.close();
const second=resolve(staging,'candidate-runtime-rebuild.db');rmSync(second,{force:true});
const repeat=buildRuntime(second,[...records].reverse(),{mode:'curated',version});repeat.close();
if(hash(second)!==hash(runtimePath))throw Error('Nondeterministic candidate runtime');rmSync(second);
const legacy=read(resolve(staging,'evidence/legacy-probe.json'));
const sourceCoverage=lock.datasets.map(s=>({datasetId:s.id,sourceRecords:rows.filter(r=>r.datasetId===s.id).length,selectedRecords:selected.filter(f=>f.source.datasetId===s.id).length,unselectedRecords:rows.filter(r=>r.datasetId===s.id&&!used.has(sourceKey(r.datasetId,r.recordId))).length,reviewStatus:s.root==='SurveyFoods'?'unclassified prepared-food evidence; no automatic recipes or Foods':'remaining source records require individual identity and portion review'}));
const categories=Object.keys(taxonomy.families).map(family=>({family,proposed:proposals.filter(f=>f.category.startsWith(family+'/')).length,selected:selected.filter(f=>f.category.startsWith(family+'/')).length,pending:pending.filter(f=>f.category.startsWith(family+'/')).length}));
const pendingReasons=Object.fromEntries([...new Set(pending.map(p=>p.reason))].sort().map(k=>[k,pending.filter(p=>p.reason===k).length]));
const summary=selected.map(f=>({id:f.id,identityKey:f.identityKey,name:f.name,category:f.category,preparation:f.preparation,variety:f.variety??null,component:f.component??null,fatContent:f.fatContent??null,aliases:f.aliases,source:{datasetId:f.source.datasetId,recordId:f.source.recordId,description:f.source.description,ndbNumber:f.source.ndbNumber},portion:f.portionEvidence,per100:Object.fromEntries(Object.entries(f.source.nutrients).map(([k,n])=>[k,n.amount]))}));
// Independent previous-run record digest, captured from the verified CL-1A v2 evidence artifact.
const previousIds=new Set(batches.filter(b=>b.name==='foods-cl1a.json'||b.name==='foods-cl1a-liquids.json').flatMap(b=>b.items.map(x=>x.id)));
const previous=summary.filter(f=>previousIds.has(f.id));
const previousDigest=createHash('sha256').update(JSON.stringify(previous)).digest('hex');
if(previous.length!==125||previousDigest!=='4fe93adbc2591df31f6a0ecc385ba994d87f2045605f893b9b675f20ef88af16')throw Error('CL-1A preservation gate failed: '+previous.length+' '+previousDigest);
const coverage=Object.fromEntries(Object.keys(units).map(k=>[k,{known:selected.filter(f=>f.source.nutrients[k].amount!==null).length,zero:selected.filter(f=>f.source.nutrients[k].amount===0).length,unknown:selected.filter(f=>f.source.nutrients[k].amount===null).length}]));
const subcategories=Object.entries(taxonomy.families).flatMap(([family,children])=>children.map(child=>({category:family+'/'+child,selected:selected.filter(f=>f.category===family+'/'+child).length})));
const manifest={schemaVersion:1,version,status:'source-backed-candidate-not-installed',productionReady:false,migrationReady:false,sourceCommit:process.env.GITHUB_SHA??null,sourceLockSha256:hash('catalog/source-lock.json'),sourceLocks:lock.datasets.map(s=>({id:s.id,release:s.release,sha256:s.sha256,rights:s.rights})),curationBatches:batches.map(b=>({name:b.name,sha256:b.sha256,proposals:b.items.length})),proposed:proposals.length,selected:selected.length,pending:pending.length,liquidSelected:selected.filter(f=>f.measureUnit==='mL').length,pendingReasons,sourceCoverage,categories,subcategories,regionalCoverage:regionalCoverage.map(r=>({region:r.region,checked:r.queries.length,retrievable:r.queries.filter(q=>q.results.length>0).length,status:'illustrative only; source and regional coverage open'})),coverage,previousCandidate:{count:previous.length,sha256:previousDigest,status:'exact-preservation-pass'},legacy:{existingImportedIds:legacy.legacyReferenceIds.length,approvedAliases:0,compatibilitySnapshotsBuilt:false,seedReservations:registry.legacyReservations,requiredBeforeMigration:'Resolve exact historical definitions and saved references, including existing pilot ID, before replacing current catalog.'},gates:{masterValidation:'pass',exactSourcePortionAndNutrientRoundTrip:'pass',indexedAliasRetrieval:'pass',deterministicRuntime:'pass',regionalCoverage:'open',liquidDensity:'source-backed selected liquids; comprehensive coverage open',completeIdentityReview:'open',legacyMigration:'open',nativePackagingAndDevice:'open'},files:[masterPath,runtimePath].map(p=>({name:p.split('/').at(-1),bytes:statSync(p).size,sha256:hash(p)}))};
write(resolve(out,'candidate-manifest.json'),manifest);
write(resolve(out,'candidate-foods.json'),summary);
write(resolve(out,'candidate-registry.json'),candidateRegistry);
write(resolve(out,'pending-review.json'),pending);
write(resolve(out,'search-evidence.json'),{checks,plan});
write(resolve(out,'regional-coverage.json'),{note:regionalReview.evidenceNote,regions:regionalCoverage,sourceCandidates:regionalReview.sourceCandidates});
write(resolve(out,'source-inventory.json'),inventory.sort((a,b)=>a.datasetId<b.datasetId?-1:a.datasetId>b.datasetId?1:Number(a.recordId)-Number(b.recordId)).map(r=>({...r,status:used.has(sourceKey(r.datasetId,r.recordId))?'selected-in-candidate':r.datasetId==='usda-fndds-2021-2023'?'prepared-source-awaiting-composition-review':'unreviewed-source-record'})));
console.log(JSON.stringify({status:manifest.status,proposed:manifest.proposed,selected:manifest.selected,pending:manifest.pending,liquidSelected:manifest.liquidSelected,pendingReasons,categories,sourceCoverage,coverage,files:manifest.files,legacyImported:legacy.legacyReferenceIds.length,search:checks.map(c=>({query:c.query,corrected:c.corrected,top:c.results.slice(0,3)})),previousCandidate:manifest.previousCandidate,subcategories,regionalCoverage:manifest.regionalCoverage,examples:summary.filter(f=>['Egg','Banana','Chicken Breast','Milk','Olive Oil','Bitter Gourd','Moringa Leaves','Water Spinach','Black Gram','Red Lentil','Roti','Fish Sauce','Soy Sauce','Coconut Water','Soursop','Java Plum','Jute Leaves','Apple','Salmon'].includes(f.name)).map(f=>({id:f.id,name:f.name,variant:f.variety??f.component??f.fatContent,sourceId:f.source.recordId,defaultAmount:f.portion.defaultAmount,measureUnit:f.portion.unit,gramsPerMl:f.portion.densityEvidence?.gramsPerMl??null})),pendingItems:pending.map(p=>({id:p.id,name:p.name,reason:p.reason}))}));
