// Consolidated clean curated candidate build; GitHub Actions acquisition/processing only.
// No runtime installation, generated file commits, or automatic production promotion.
import {readFileSync,writeFileSync,mkdirSync,readdirSync,statSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {loadPinnedArchive,normalizeFood} from './normalize.mjs';
import {createMaster,rebuildSearch,units} from './master.mjs';
import {validateReleaseMaster,masterRuntimeRecords} from './release-master.mjs';
import {curateFoods,populateFoodMaster,sourceKey} from './curate-foods.mjs';
import {resolveReviewedProposals} from './reviewed-proposals.mjs';
import {loadCommercialCandidates} from './commercial-source-adapter.mjs';
import {loadPublishedRecipes,populateRecipeMaster} from './curate-recipes.mjs';
import {compileMeals,populateMealMaster} from './curate-meals.mjs';
import {loadApprovedCnf} from './cnf-source-adapter.mjs';
import {foodExpansion,recipeExpansion,commercialExpansion,mealExpansion} from './clean-expansion.mjs';
import {publishCanonicalPresentation,foodRank} from './canonical-presentation.mjs';
import {buildRuntime,getRuntimeDetail,searchRuntime,queryPlan,findRuntimeBarcode} from './runtime.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const write=(p,v)=>writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const staging=resolve('catalog/.staging'),out=resolve(staging,'evidence/clean-library');
rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
const usdaLock=read('catalog/source-lock.json'),internationalLock=read('catalog/international-approved-sources.json'),commercialLock=read('catalog/commercial-approved-sources.json'),recipeSourceLock=read('catalog/recipe-source-lock.json'),lock={...usdaLock,datasets:[...usdaLock.datasets,...internationalLock.datasets,...commercialLock.datasets,recipeSourceLock]},registry=read('catalog/identity-registry.json'),taxonomy=read('catalog/taxonomy.json');
const batches=readdirSync('catalog/curation').filter(n=>/^foods-.*\.json$/.test(n)).sort().map(name=>({name,sha256:hash('catalog/curation/'+name),...read('catalog/curation/'+name)}));
if(!batches.length||batches.some(b=>b.schemaVersion!==1||!Array.isArray(b.items)))throw Error('Missing/invalid curation batches');
const rows=[],inventory=[],seen=new Set();
for(const s of usdaLock.datasets){
 for(const raw of loadPinnedArchive(resolve(staging,s.id+'.zip'),s)){
  const r=normalizeFood(raw,s),key=sourceKey(r.datasetId,r.recordId);
  if(seen.has(key))throw Error('Duplicate source identity '+key);
  seen.add(key);rows.push(r);
  inventory.push({datasetId:r.datasetId,recordId:r.recordId,description:r.description,ndbNumber:r.ndbNumber,foodCode:r.foodCode,sourceCategory:typeof raw.foodCategory==='string'?raw.foodCategory:raw.foodCategory?.description??null,missingCore:r.missingCore,portions:r.portionCandidates});
 }
}
for(const s of internationalLock.datasets){
 for(const r of loadApprovedCnf(staging,s,Object.keys(units))){
  const key=sourceKey(r.datasetId,r.recordId);if(seen.has(key))throw Error('Duplicate international source identity '+key);
  seen.add(key);rows.push(r);inventory.push({datasetId:r.datasetId,recordId:r.recordId,description:r.description,ndbNumber:r.ndbNumber,sourceCategory:r.sourceCategory,missingCore:r.missingCore,portions:r.portionCandidates,sourceProvenance:r.sourceProvenance});
 }
}
const proposals=batches.flatMap(b=>resolveReviewedProposals(b,rows,lock));
const options={lock,registry,taxonomy};
const base=curateFoods(proposals,rows,options);
if(base.pending.length||base.selected.length!==1122)throw Error('Frozen generic Food checkpoint changed');
const commercialSelection=read('catalog/curation/commercial-cl1.json');
const baseCommercial=loadCommercialCandidates(staging,commercialLock.datasets[0],commercialSelection,registry,taxonomy);
const baseFoods=[...base.selected,...baseCommercial.selected].sort((a,b)=>a.id<b.id?-1:1);
if(baseFoods.length!==1276)throw Error('Frozen Food checkpoint count changed');
const genericReview=foodExpansion(rows,inventory,baseFoods,registry,taxonomy);
const extraGeneric=curateFoods(genericReview.items,rows,options);
if(extraGeneric.pending.length)throw Error('Selected expansion source/portion mismatch '+JSON.stringify(extraGeneric.pending.slice(0,10)));
const commercialReview=commercialExpansion(staging,commercialSelection,registry);
const commercial=loadCommercialCandidates(staging,commercialLock.datasets[0],{...commercialSelection,items:[...commercialSelection.items,...commercialReview.items]},registry,taxonomy);
const genericSelected=[...base.selected,...extraGeneric.selected];
const pending=[...base.pending,...extraGeneric.pending];
const selected=[...genericSelected,...commercial.selected].sort((a,b)=>a.id<b.id?-1:1);
proposals.push(...genericReview.items,...commercial.selected);
if(new Set(selected.map(f=>f.id)).size!==selected.length||new Set(selected.map(f=>f.identityKey)).size!==selected.length||new Set(selected.map(f=>sourceKey(f.source.datasetId,f.source.recordId))).size!==selected.length)throw Error('Combined identity/source collision');
if(selected.length!==proposals.length||pending.length)throw Error('Exact curation gate failed');
const cnfSelected=selected.filter(f=>f.source.datasetId==='ca-cnf-2026');
// Frozen published recipe definitions retain their exact prior linkage. New
// recipes may use the expanded Food set; do not silently rewrite old recipes.
const recipeSelection=read('catalog/curation/recipes-cl2.json');
const baseRecipes=loadPublishedRecipes(staging,recipeSourceLock,recipeSelection,rows,baseFoods,registry,taxonomy);
if(baseRecipes.selected.length!==269||baseRecipes.pending.length)throw Error('Frozen recipe checkpoint changed');
const ingredientRows=read(resolve(staging,'evidence/fndds-ingredients/ingredient-rows.json'));
const recipeReview=recipeExpansion(rows,selected,baseRecipes.selected,recipeSelection,registry,ingredientRows);
const extraRecipes=loadPublishedRecipes(staging,recipeSourceLock,{...recipeSelection,items:recipeReview.items},rows,selected,registry,taxonomy);
const recipes={selected:[...baseRecipes.selected,...extraRecipes.selected],pending:extraRecipes.pending,receipt:baseRecipes.receipt};
const mealSelection=read('catalog/curation/meals-cl3.json');
const mealReview=mealExpansion(mealSelection,selected,recipes.selected,registry);
const meals=compileMeals({...mealSelection,items:[...mealSelection.items,...mealReview.items]},selected,recipes.selected,registry,taxonomy);
const entityCount=selected.length+recipes.selected.length+meals.length;
const activeIds=new Set([...selected,...recipes.selected,...meals].map(f=>f.id)),used=new Set(selected.map(f=>sourceKey(f.source.datasetId,f.source.recordId)));
if(activeIds.size!==entityCount)throw Error('Food/Recipe/Meal ID collision');
const recipeUsed=new Set(recipes.selected.map(f=>sourceKey(f.source.datasetId,f.source.recordId)));
if([...recipeUsed].some(k=>used.has(k)))throw Error('Recipe/Food source collision');
const candidateRegistry={...registry,legacyReservations:[],policy:'Clean curated library; no former imported library definitions or compatibility aliases are included',identities:registry.identities.map(r=>activeIds.has(r.id)?{...r,status:'active'}:r)};
const masterOptions={...options,registry:candidateRegistry};
const expansion={policy:'explicit editorial food/recipe/product family cohorts, exact pinned source and source portion; duplicate and ambiguity exclusions; authored meal combinations; review candidate, not comprehensive release claim',food:genericReview.counts,commercial:commercialReview.counts,recipe:recipeReview.counts,meals:mealReview.counts,added:{generic:extraGeneric.selected.length,commercial:commercial.selected.length-baseCommercial.selected.length,recipe:extraRecipes.selected.length,meal:mealReview.items.length},unresolvedSelectedRecipes:extraRecipes.pending};
const searchPriorities=read('catalog/search-priority.json').queries;
const masterPath=resolve(out,'candidate-master.db'),runtimePath=resolve(out,'candidate-runtime.db');
const master=createMaster(masterPath);
populateFoodMaster(master,selected,masterOptions);populateRecipeMaster(master,recipes.selected,{sourceLock:recipeSourceLock});populateMealMaster(master,meals);rebuildSearch(master);
const issues=validateReleaseMaster(master,masterOptions);
if(issues.length)throw Error('Candidate master validation: '+JSON.stringify(issues));
const sourceRecords=masterRuntimeRecords(master,masterOptions);
const records=publishCanonicalPresentation(master,sourceRecords);
rebuildSearch(master);
const presentationById=new Map(records.map(r=>[r.id,r]));
const presentationChanges=records.flatMap((r,i)=>{const prev=sourceRecords[i];return ['name','preparation','variety','component','fatContent'].some(k=>r[k]!==prev[k])?[{id:r.id,kind:r.kind,sourceName:prev.name,name:r.name,preparation:r.preparation,variety:r.variety,component:r.component,fatContent:r.fatContent,rank:foodRank(r)}]:[]});
const correctedMasterIssues=validateReleaseMaster(master,masterOptions);if(correctedMasterIssues.length)throw Error('Corrected master validation failed '+JSON.stringify(correctedMasterIssues));
master.exec('vacuum');master.close();
const version='clean-library-candidate-v2';
const buildOptions={mode:'curated',version,searchPriorities,clean:true};
const db=buildRuntime(runtimePath,records,buildOptions);
if(db.prepare("select count(*) n from sqlite_schema where name in ('compatibility_foods','legacy_ids')").get().n!==0||db.prepare('select count(*) n from item_search').get().n!==entityCount||db.prepare('pragma user_version').get().user_version!==5||getRuntimeDetail(db,'fdc-167782')!==null||getRuntimeDetail(db,'usda-egg-1123')!==null)throw Error('Clean runtime isolation gate failed');
if(getRuntimeDetail(db,'fitmacros-egg-raw').per100.protein!==12.6)throw Error('Canonical egg profile changed');
for(const f of selected){
 const detail=getRuntimeDetail(db,f.id);
 if(!detail||detail.name!==presentationById.get(f.id).name||detail.defaultLogAmount!==f.defaultAmount||detail.measureUnit!==f.measureUnit||detail.gramsPerMl!==f.gramsPerMl||Object.keys(detail.per100).length!==37||Object.keys(units).some(k=>detail.per100[k]!==f.source.nutrients[k].amount))throw Error('Candidate round-trip mismatch '+f.id);
 for(const a of f.aliases)if(!searchRuntime(db,a,{limit:100}).rows.some(r=>r.id===f.id))throw Error('Candidate alias not retrievable '+f.id+' '+a);
}
const checks=['egg','eggs','banana','almonds','aubergine','brinjal','chikcen breast','rice','red delicious apple','milk','olive oil','ampalaya','kangkong','malunggay','saluyot','guyabano','jamun','urad','masoor dal','patis','shoyu','roti','tahini','fuji apple','wild atlantic salmon','silverbeet','teff','besan','bangus','lapu lapu','toor dal','cassava flour','black rice','brown rice','whole milk','kefir','quark','bocconcini','havarti','celeriac','parsnip','oat bran','hemp milk','zzxqnotfound'].map(query=>({query,...(()=>{const r=searchRuntime(db,query,{limit:10});return {corrected:r.corrected,results:r.rows.map(x=>({id:x.id,name:x.name,preparation:x.preparation,variety:x.variety,defaultAmount:x.default_amount}))};})()}));
if(checks.find(x=>x.query==='zzxqnotfound').results.length)throw Error('Unexpected unmatched search result');
const requiredSearch={'egg':'Egg','eggs':'Egg','brinjal':'Eggplant','chikcen breast':'Chicken Breast','ampalaya':'Bitter Gourd','kangkong':'Water Spinach','malunggay':'Moringa Leaves','saluyot':'Jute Leaves','guyabano':'Soursop','jamun':'Java Plum','urad':'Black Gram','masoor dal':'Red Lentil','patis':'Fish Sauce','shoyu':'Soy Sauce','roti':'Roti','tahini':'Tahini','fuji apple':'Apple','wild atlantic salmon':'Salmon','silverbeet':'Swiss Chard','teff':'Teff','besan':'Chickpea Flour','bangus':'Milkfish','lapu lapu':'Grouper','toor dal':'Pigeon Pea','cassava flour':'Cassava Flour','kefir':'Kefir','quark':'Quark','bocconcini':'Bocconcini','havarti':'Havarti','celeriac':'Celeriac','parsnip':'Parsnip','oat bran':'Oat Bran','hemp milk':'Hemp Milk'};
for(const [query,name] of Object.entries(requiredSearch)){
 const check=checks.find(x=>x.query===query);
 if(check?.results[0]?.name!==name)throw Error('Curated search relevance regression '+query+': '+JSON.stringify(check));
}
for(const [query,id] of Object.entries({rice:'fm_food_000069',milk:'fm_food_000105',apple:'fm_food_000005','black rice':'fm_food_000521','whole milk':'fm_food_000105'})){
 const r=searchRuntime(db,query,{limit:10});if(r.rows[0]?.id!==id)throw Error('Broad/explicit priority regression '+query+': '+JSON.stringify(r.rows.slice(0,2)));
}
if(!checks.find(x=>x.query==='chikcen breast').corrected)throw Error('Typo fallback regression');
// Enforce rank and explicit intent on the compiled source-backed database.
const expectedBasic={'potato':'fm_food_000030','potatoes':'fm_food_000030','potato whole':'fm_food_000030','whole potato':'fm_food_000030','raw potato':'fm_food_000030','potato raw':'fm_food_000030','uncooked potato':'fm_food_000030','potato uncooked':'fm_food_000030','egg':'fitmacros-egg-raw','eggs':'fitmacros-egg-raw','raw egg':'fitmacros-egg-raw','chicken breast':'fm_food_000050','breast chicken':'fm_food_000050','raw chicken breast':'fm_food_000050','apple':'fm_food_000005','banana':'fm_food_000001','carrot':'fm_food_000028','tomato':'fm_food_000043','rice':'fm_food_000069','milk':'fm_food_000105','whole milk':'fm_food_000105'};
const intentChecks=[];
if(entityCount!==8923||createHash('sha256').update(JSON.stringify([...activeIds].sort())).digest('hex')!=='f1a14260ea37302cbd645c0531da685ec78db7fdb4225c10bc1ae3006caf463e')throw Error('Corrective scope changed the frozen v1 identity set: '+entityCount);
for(const query of ['chicken','raw chicken','beef','raw beef','pork','turkey']){
 const result=searchRuntime(db,query,{limit:10}),first=result.rows[0];
 intentChecks.push({query,expected:'raw ordinary meat, not isolated organ/skin/fat',top:result.rows.slice(0,5)});
 if(!first||first.kind!=='food'||first.brand||first.preparation!=='raw'||/\b(?:spleen|pancreas|gizzard|brains?|liver|kidney|separable fat|backfat|mechanically deboned|skin only)\b|(?:^|·)\s*skin\s*\(/i.test([first.variety,first.component].join(' ')))throw Error('Basic meat rank regression '+query+' '+JSON.stringify(result.rows.slice(0,3)));
}
for(const [query,id] of Object.entries(expectedBasic)){
 const result=searchRuntime(db,query,{limit:10});
 intentChecks.push({query,expected:id,top:result.rows.slice(0,5)});
 if(result.rows[0]?.id!==id)throw Error('Canonical basic rank regression '+query+' '+JSON.stringify(result.rows.slice(0,3)));
}
for(const [query,expect] of Object.entries({'potato skin':{kind:'food',name:'Potato',attr:'skin'},'russet potato':{kind:'food',name:'Potato',attr:'russet'},'potato russet':{kind:'food',name:'Potato',attr:'russet'},'boiled potato':{kind:'recipe',name:'Boiled Potato'},'potato boiled':{kind:'recipe',name:'Boiled Potato'},'mashed potato':{kind:'recipe',name:'Mashed Potato'},'potato mashed':{kind:'recipe',name:'Mashed Potato'},'grilled chicken breast':{kind:'recipe',name:'Grilled Chicken Breast'},'black rice':{kind:'food',name:'Rice',attr:'black'}})){
 const result=searchRuntime(db,query,{limit:10}),first=result.rows[0];
 intentChecks.push({query,expected:expect,top:result.rows.slice(0,5)});
 if(!first||first.kind!==expect.kind||first.name!==expect.name||expect.attr&&!String(first.variety??'').toLowerCase().includes(expect.attr))throw Error('Canonical explicit intent regression '+query+' '+JSON.stringify(result.rows.slice(0,3)));
}
for(const r of records){
 if(/\(\s*\)/.test(r.name)||r.kind==='food'&&!r.brand&&(/[,()]|\b(?:raw|uncooked)\b/i.test(r.name)))throw Error('Unclean canonical title '+r.id+' '+r.name);
}

const regionalReview=read('catalog/coverage-gaps.json');
const regionalCoverage=regionalReview.regions.map(r=>({region:r.region,scope:'illustrative ingredient/alias availability, not national composition or complete coverage',queries:(r.queries??[]).map(query=>({query,results:searchRuntime(db,query,{limit:5}).rows.map(x=>({id:x.id,name:x.name,variety:x.variety}))})),remaining:r.remaining??[]}));
const page1=searchRuntime(db,'chicken',{limit:5,offset:0}).rows.map(r=>r.id);
const page2=searchRuntime(db,'chicken',{limit:5,offset:5}).rows.map(r=>r.id);
const whole=searchRuntime(db,'chicken',{limit:10,offset:0}).rows.map(r=>r.id);
if(JSON.stringify([...page1,...page2])!==JSON.stringify(whole))throw Error('Indexed pagination regression');
if(db.prepare('select count(*) n from barcodes').get().n!==commercial.selected.length)throw Error('Unverified GTIN in candidate');
for(const f of commercial.selected){const c=f.source.commercial;if(findRuntimeBarcode(db,c.sourceGtin)?.id!==f.id||findRuntimeBarcode(db,c.gtin)?.id!==f.id||!searchRuntime(db,f.name,{limit:100}).rows.some(r=>r.id===f.id))throw Error('Commercial indexed round-trip mismatch '+f.id);}
if(findRuntimeBarcode(db,'00000000000001')!==null||findRuntimeBarcode(db,'invalid')!==null)throw Error('Invalid barcode unexpectedly resolved');
const recipeChecks=[];
for(const f of recipes.selected){
 const detail=getRuntimeDetail(db,f.id);
 if(!detail||detail.kind!=='recipe'||detail.name!==presentationById.get(f.id).name||detail.defaultLogAmount!==f.defaultAmount||detail.measureUnit!=='g'||detail.barcode!==null||Object.keys(detail.per100).length!==37||Object.keys(units).some(k=>detail.per100[k]!==f.source.nutrients[k].amount)||JSON.stringify(detail.recipe)!==JSON.stringify(f.metadata)||JSON.stringify(detail.components.map(c=>({id:c.id,grams:c.grams})))!==JSON.stringify(f.components.map(c=>({id:c.id,grams:c.grams}))))throw Error('Recipe round-trip mismatch '+f.id);
 for(const alias of f.aliases)if(!searchRuntime(db,alias,{kind:'recipe',limit:100}).rows.some(r=>r.id===f.id))throw Error('Recipe alias not retrievable '+f.id+' '+alias);
}
for(const query of ['boiled egg','scrambled egg','grilled chicken breast','cooked rice','chicken biryani','dal','pho','pad thai','adobo with rice','congee','fufu','injera','kimchi','tabbouleh','falafel']){
 const result=searchRuntime(db,query,{kind:'recipe',limit:10}).rows;
 recipeChecks.push({query,results:result.map(r=>({id:r.id,name:r.name}))});
}
const mealChecks=[];
for(const m of meals){
 const d=getRuntimeDetail(db,m.id);
 if(!d||d.kind!=='meal'||d.name!==presentationById.get(m.id).name||d.defaultLogAmount!==m.defaultAmount||d.measureUnit!=='g'||d.barcode!==null||Object.keys(d.per100).length!==37||Object.keys(units).some(k=>d.per100[k]!==m.per100[k])||JSON.stringify(d.components.map(c=>({id:c.id,grams:c.grams})))!==JSON.stringify(m.components.map(c=>({id:c.id,grams:c.grams}))))throw Error('Meal round-trip mismatch '+m.id);
 for(const k of Object.keys(units)){
  const childValues=m.components.map(c=>({value:getRuntimeDetail(db,c.id).per100[k],grams:c.grams}));
  const expect=childValues.some(c=>c.value===null)?null:childValues.reduce((s,c)=>s+c.value*c.grams/100,0);
  const actual=d.per100[k]===null?null:d.per100[k]*d.defaultLogAmount/100;
  if(expect===null?actual!==null:actual===null||Math.abs(actual-expect)>Math.max(1e-9,Math.abs(expect)*1e-12))throw Error('Meal nutrient reconciliation '+m.id+' '+k);
 }
 const results=searchRuntime(db,m.name,{kind:'meal',limit:100}).rows;
 if(!results.some(r=>r.id===m.id))throw Error('Meal name not retrievable '+m.id+' '+m.name);
 mealChecks.push({id:m.id,name:m.name,searchRank:results.findIndex(r=>r.id===m.id)+1});
}
const plan=queryPlan(db,'egg');db.close();
const second=resolve(staging,'candidate-runtime-rebuild.db');rmSync(second,{force:true});
const repeat=buildRuntime(second,[...records].reverse(),buildOptions);repeat.close();
if(hash(second)!==hash(runtimePath))throw Error('Nondeterministic candidate runtime');rmSync(second);
const supplemental=read(resolve(staging,'evidence/supplemental-sources.json'));
const sourceCoverage=lock.datasets.filter(s=>!['BrandedFoods','FNDDSIngredientsWorkbook'].includes(s.root)).map(s=>({datasetId:s.id,sourceRecords:rows.filter(r=>r.datasetId===s.id).length,selectedRecords:selected.filter(f=>f.source.datasetId===s.id).length,unselectedRecords:rows.filter(r=>r.datasetId===s.id&&!used.has(sourceKey(r.datasetId,r.recordId))).length,reviewStatus:s.root==='SurveyFoods'?'selected published models; remaining source records held for separate coverage review':'selected explicit editorial cohort; remaining source records require further identity/portion review'}));
const categories=Object.keys(taxonomy.families).map(family=>({family,proposed:proposals.filter(f=>f.category.startsWith(family+'/')).length,selected:selected.filter(f=>f.category.startsWith(family+'/')).length,pending:pending.filter(f=>f.category.startsWith(family+'/')).length}));
const pendingReasons=Object.fromEntries([...new Set(pending.map(p=>p.reason))].sort().map(k=>[k,pending.filter(p=>p.reason===k).length]));
const summary=selected.map(f=>({id:f.id,identityKey:f.identityKey,name:f.name,category:f.category,preparation:f.preparation,variety:f.variety??null,component:f.component??null,fatContent:f.fatContent??null,aliases:f.aliases,source:{datasetId:f.source.datasetId,recordId:f.source.recordId,description:f.source.description,ndbNumber:f.source.ndbNumber},portion:f.portionEvidence,...(f.source.commercial?{brand:f.brand,commercial:f.source.commercial}:{}),per100:Object.fromEntries(Object.entries(f.source.nutrients).map(([k,n])=>[k,n.amount]))}));
// Independent previous-run record digest, captured from the verified CL-1A v2 evidence artifact.
const previousIds=new Set(batches.filter(b=>b.name==='foods-cl1a.json'||b.name==='foods-cl1a-liquids.json').flatMap(b=>b.items.map(x=>x.id)));
const previous=summary.filter(f=>previousIds.has(f.id));
const previousDigest=createHash('sha256').update(JSON.stringify(previous)).digest('hex');
if(previous.length!==125||previousDigest!=='4fe93adbc2591df31f6a0ecc385ba994d87f2045605f893b9b675f20ef88af16')throw Error('CL-1A preservation gate failed: '+previous.length+' '+previousDigest);
const previousBIds=new Set(batches.filter(b=>b.name==='foods-cl1a.json'||b.name==='foods-cl1a-liquids.json'||b.name==='foods-cl1b.json').flatMap(b=>b.items.map(x=>x.id)));
const previousB=summary.filter(f=>previousBIds.has(f.id));
const previousBDigest=createHash('sha256').update(JSON.stringify(previousB)).digest('hex');
if(previousB.length!==559||previousBDigest!=='6cf773c68eb90ca39cba58a33a799f5dc2f071449895c0456d1240b04aa1af39')throw Error('CL-1B preservation failed: '+previousB.length+' '+previousBDigest);
const priorCl1cIds=new Set(batches.filter(b=>['foods-cl1a.json','foods-cl1a-liquids.json','foods-cl1b.json','foods-cl1c.json'].includes(b.name)).flatMap(b=>b.items.map(x=>x.id)));
const priorCl1c=summary.filter(f=>priorCl1cIds.has(f.id));
const priorCl1cDigest=createHash('sha256').update(JSON.stringify(priorCl1c)).digest('hex');
if(priorCl1c.length!==687||priorCl1cDigest!=='959fc57dd339e3172c9944d600c763b3236c0c232882775e66607b5ab7a6de50')throw Error('CL-1C baseline preservation failed: '+priorCl1c.length+' '+priorCl1cDigest);
const checkpoint=read('catalog/curation/checkpoint-cl1d.json');
const priorById=new Map(summary.map(f=>[f.id,f]));
if(checkpoint.ids.length!==722||new Set(checkpoint.ids).size!==722)throw Error('Invalid frozen CL-1D identity set');
const priorD=checkpoint.ids.map(id=>{const f=priorById.get(id);if(!f)throw Error('Missing frozen CL-1D Food '+id);return f;});
const priorDDigest=createHash('sha256').update(JSON.stringify(priorD)).digest('hex');
const itemHashDigest=createHash('sha256').update(Buffer.concat(priorD.map(f=>createHash('sha256').update(JSON.stringify(f)).digest()))).digest('hex');
if(priorDDigest!==checkpoint.summarySha256||itemHashDigest!==checkpoint.orderedItemHashSha256)throw Error('CL-1D exact record preservation failed '+priorDDigest+' '+itemHashDigest);
const checkpointE=read('catalog/curation/checkpoint-cl1e.json');
if(checkpointE.ids.length!==952||new Set(checkpointE.ids).size!==952)throw Error('Invalid frozen CL-1E identity set');
const priorE=checkpointE.ids.map(id=>{const f=priorById.get(id);if(!f)throw Error('Missing frozen CL-1E Food '+id);return f;});
const priorEDigest=createHash('sha256').update(JSON.stringify(priorE)).digest('hex');
const priorEItemDigest=createHash('sha256').update(Buffer.concat(priorE.map(f=>createHash('sha256').update(JSON.stringify(f)).digest()))).digest('hex');
if(priorEDigest!==checkpointE.summarySha256||priorEItemDigest!==checkpointE.orderedItemHashSha256)throw Error('CL-1E exact record preservation failed '+priorEDigest+' '+priorEItemDigest);
const checkpointExpanded=read('catalog/curation/checkpoint-cl1-expanded.json');
const priorExpanded=checkpointExpanded.ids.map(id=>{const f=priorById.get(id);if(!f)throw Error('Missing frozen expanded identity '+id);return f;});
const expandedDigest=createHash('sha256').update(JSON.stringify(priorExpanded)).digest('hex');
const expandedItemDigest=createHash('sha256').update(Buffer.concat(priorExpanded.map(f=>createHash('sha256').update(JSON.stringify(f)).digest()))).digest('hex');
if(priorExpanded.length!==1122||new Set(checkpointExpanded.ids).size!==1122||expandedDigest!==checkpointExpanded.summarySha256||expandedItemDigest!==checkpointExpanded.orderedItemHashSha256)throw Error('Expanded exact preservation failure');
const cl1=read('catalog/curation/checkpoint-cl1-commercial.json');
const cl1Prior=cl1.ids.map(id=>{const f=priorById.get(id);if(!f)throw Error('Missing CL-1 Food '+id);return f;});
const cl1Digest=createHash('sha256').update(JSON.stringify(cl1Prior)).digest('hex');
const cl1ItemDigest=createHash('sha256').update(Buffer.concat(cl1Prior.map(f=>createHash('sha256').update(JSON.stringify(f)).digest()))).digest('hex');
if(cl1Prior.length!==1276||summary.length<1276||new Set(cl1.ids).size!==1276||cl1Digest!==cl1.summarySha256||cl1ItemDigest!==cl1.orderedItemHashSha256)throw Error('Full CL-1 preservation failed '+cl1Digest);
const coverage=Object.fromEntries(Object.keys(units).map(k=>[k,{known:selected.filter(f=>f.source.nutrients[k].amount!==null).length,zero:selected.filter(f=>f.source.nutrients[k].amount===0).length,unknown:selected.filter(f=>f.source.nutrients[k].amount===null).length}]));
const subcategories=Object.entries(taxonomy.families).flatMap(([family,children])=>children.map(child=>({category:family+'/'+child,selected:selected.filter(f=>f.category===family+'/'+child).length})));
// Exact source-description and NDB identity overlap evidence only; never merge or remap an existing Food.
const normalizeDescription=v=>String(v??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/\(includes foods for usda's food distribution program\)/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const ndbKey=v=>v==null||!String(v).trim()?null:String(v).padStart(5,'0');
const selectedByDescription=new Map(),selectedByNdb=new Map();
for(const f of selected){
 const d=normalizeDescription(f.source.description),n=ndbKey(f.source.ndbNumber);
 for(const [map,key] of [[selectedByDescription,d],[selectedByNdb,n]])if(key){const ids=map.get(key)??[];ids.push(f.id);map.set(key,ids);}
}
const overlapFor=r=>[...new Set([...(selectedByDescription.get(normalizeDescription(r.description))??[]),...(selectedByNdb.get(ndbKey(r.ndbNumber))??[])])].sort();
const preparedCategories=new Set(['Mixed Dishes','Meals, Entrees, and Side Dishes','Fast Foods','Restaurant Foods']);
const sourceDisposition=r=>used.has(sourceKey(r.datasetId,r.recordId))?'selected-in-candidate':recipeUsed.has(sourceKey(r.datasetId,r.recordId))?'selected-published-recipe':r.datasetId==='usda-fndds-2021-2023'?'prepared-source-awaiting-composition-review':r.missingCore?.length?'missing-core-review':!r.portions?.some(p=>Number.isFinite(p.gramWeight)&&p.gramWeight>0)?'missing-positive-portion-review':preparedCategories.has(r.sourceCategory)?'prepared-category-review':overlapFor(r).length?'exact-description-or-ndb-overlap-review':'unreviewed-source-record';
const sourceDispositionCounts=Object.fromEntries(lock.datasets.filter(s=>!['BrandedFoods','FNDDSIngredientsWorkbook'].includes(s.root)).map(s=>[s.id,Object.fromEntries([...new Set(inventory.filter(r=>r.datasetId===s.id).map(sourceDisposition))].sort().map(k=>[k,inventory.filter(r=>r.datasetId===s.id&&sourceDisposition(r)===k).length]))]));
const recipeSummary=recipes.selected.map(f=>({id:f.id,kind:'recipe',identityKey:f.identityKey,name:f.name,category:f.category,aliases:f.aliases,source:{datasetId:f.source.datasetId,recordId:f.source.recordId,description:f.source.description,foodCode:f.metadata.foodCode},defaultAmount:f.defaultAmount,measureUnit:'g',recipe:f.metadata,components:f.components.map(c=>({id:c.id,grams:c.grams})),per100:Object.fromEntries(Object.entries(f.source.nutrients).map(([k,n])=>[k,n.amount]))}));
const cl2=read('catalog/curation/checkpoint-cl2.json');
const frozenRecipeIds=new Set(recipeSelection.items.map(f=>f.id));
const frozenRecipes=recipeSummary.filter(f=>frozenRecipeIds.has(f.id));
const cl2Digest=createHash('sha256').update(JSON.stringify(frozenRecipes)).digest('hex');
const cl2ItemDigest=createHash('sha256').update(Buffer.concat(frozenRecipes.map(f=>createHash('sha256').update(JSON.stringify(f)).digest()))).digest('hex');
if(frozenRecipes.length!==cl2.count||cl2Digest!==cl2.summarySha256||cl2ItemDigest!==cl2.orderedItemHashSha256)throw Error('CL-2 exact preservation failed '+cl2Digest);
const mealSummary=meals.map(m=>({id:m.id,kind:m.kind,identityKey:m.identityKey,name:m.name,category:m.category,aliases:m.aliases,source:'fitmacros authored assembly; constituent nutrition source-backed',defaultAmount:m.defaultAmount,measureUnit:'g',components:m.components.map(c=>({id:c.id,kind:c.kind,name:c.name,amount:c.amount,unit:c.unit,grams:c.grams,gramsPerMl:c.gramsPerMl})),per100:m.per100,perServing:Object.fromEntries(Object.entries(m.per100).map(([k,v])=>[k,v===null?null:v*m.defaultAmount/100]))}));
const frozenMealIds=new Set(mealSelection.items.map(f=>f.id));
const frozenMeals=mealSummary.filter(f=>frozenMealIds.has(f.id));
const cl3Digest=createHash('sha256').update(JSON.stringify(frozenMeals)).digest('hex');
if(frozenMeals.length!==178||cl3Digest!=='2904afb687f606a25b83c6714d967076f94269f01dcebdf2b6f87844a119a8b1')throw Error('CL-3 exact preservation failed '+cl3Digest);
const mealStats={selected:meals.length,componentRows:meals.reduce((s,m)=>s+m.components.length,0),foodReferences:meals.reduce((s,m)=>s+m.components.filter(c=>c.kind==='food').length,0),recipeReferences:meals.reduce((s,m)=>s+m.components.filter(c=>c.kind==='recipe').length,0),volumeReferences:meals.reduce((s,m)=>s+m.components.filter(c=>c.unit==='mL').length,0),categories:Object.fromEntries(taxonomy.families.meals.map(c=>[c,meals.filter(m=>m.category==='meals/'+c).length])),searchExactNameRetrieved:mealChecks.length,searchTopRank:mealChecks.filter(c=>c.searchRank===1).length,knownNutrientSlots:meals.reduce((s,m)=>s+Object.values(m.per100).filter(v=>v!==null).length,0),totalNutrientSlots:meals.length*37};
const recipeStats={proposed:recipes.selected.length+recipes.pending.length,selected:recipes.selected.length,pending:recipes.pending.length,method:'published',calculated:0,linkedIngredientRows:recipes.selected.reduce((s,f)=>s+f.metadata.linkedCount,0),ingredientRows:recipes.selected.reduce((s,f)=>s+f.metadata.ingredients.length,0),completeCanonicalBatches:recipes.selected.filter(f=>f.components.length>0).length,sourceModelFinishedMass:recipes.selected.filter(f=>f.metadata.finishedGrams!==null).length,retentionCodeRows:recipes.selected.reduce((s,f)=>s+f.metadata.ingredients.filter(i=>i.retentionCode!=='0').length,0),categories:Object.fromEntries(taxonomy.families.recipes.map(c=>[c,recipes.selected.filter(f=>f.category==='recipes/'+c).length])),search:recipeChecks};
const manifest={schemaVersion:2,entityCount,expansion,priorCl3:{count:178,sha256:cl3Digest,status:'exact-preservation-pass'},recipeStats,mealStats,priorCl2:{count:frozenRecipes.length,sha256:cl2Digest,orderedItemHashSha256:cl2ItemDigest,status:'exact-preservation-pass'},mealSelectionSha256:hash('catalog/curation/meals-cl3.json'),priorCl1:{count:cl1Prior.length,sha256:cl1Digest,orderedItemHashSha256:cl1ItemDigest,status:'exact-preservation-pass'},recipeSourceLockSha256:hash('catalog/recipe-source-lock.json'),recipeSelectionSha256:hash('catalog/curation/recipes-cl2.json'),priorExpanded:{count:priorExpanded.length,sha256:expandedDigest,orderedItemHashSha256:expandedItemDigest,status:'exact-preservation-pass'},commercialSelected:commercial.selected.length,verifiedBarcodeCount:commercial.selected.length,commercialSourceReceipt:commercial.receipt,commercialSelectionSha256:hash('catalog/curation/commercial-cl1.json'),priorCl1e:{count:priorE.length,sha256:priorEDigest,orderedItemHashSha256:priorEItemDigest,status:'exact-preservation-pass'},priorCl1d:{count:priorD.length,sha256:priorDDigest,orderedItemHashSha256:itemHashDigest,status:'exact-preservation-pass'},sourceDispositionCounts,commercialReview:regionalReview.commercialReview,version,status:'source-backed-candidate-not-installed',productionReady:false,migrationReady:false,sourceCommit:process.env.GITHUB_SHA??null,sourceLockSha256:hash('catalog/source-lock.json'),internationalSourceLockSha256:hash('catalog/international-approved-sources.json'),sourceLocks:lock.datasets.map(s=>({id:s.id,release:s.release,sha256:s.sha256,rights:s.rights})),curationBatches:batches.map(b=>({name:b.name,sha256:b.sha256,proposals:b.items.length})),proposed:proposals.length,selected:selected.length,pending:pending.length,liquidSelected:selected.filter(f=>f.measureUnit==='mL').length,pendingReasons,internationalSelected:cnfSelected.length,sourceCoverage,categories,subcategories,regionalCoverage:regionalCoverage.map(r=>({region:r.region,checked:r.queries.length,retrievable:r.queries.filter(q=>q.results.length>0).length,status:'illustrative only; source and regional coverage open'})),coverage,previousCandidate:{count:previous.length,sha256:previousDigest,status:'exact-preservation-pass'},priorCl1c:{count:priorCl1c.length,sha256:priorCl1cDigest,status:'exact-preservation-pass'},priorCl1b:{count:previousB.length,sha256:previousBDigest,status:'exact-preservation-pass'},supplementalSources:supplemental.receipts.map(r=>({id:r.id,status:r.status,sha256:r.actualSha256??null,bytes:r.bytes??null})),searchPriorities,legacy:{status:'retired-by-user',priorDefinitionCount:12688,packagedDefinitionCount:0,packagedLegacyAliasCount:0,compatibilityTablePresent:false,legacyTablePresent:false,policy:'Clean replacement; do not migrate or include retired imported catalog. Preserve saved diary nutrient snapshots independently; reset unresolved retired references during reviewed final app cutover.'},gates:{masterValidation:'pass',exactSourcePortionAndNutrientRoundTrip:'pass',indexedAliasRetrieval:'pass',deterministicRuntime:'pass',regionalCoverage:'open',liquidDensity:'source-backed selected liquids; comprehensive coverage open',completeIdentityReview:'open',legacyRemoval:'pass: zero legacy definitions or tables in clean v5 runtime; final app cutover not activated',nativePackagingAndDevice:'open'},files:[masterPath,runtimePath].map(p=>({name:p.split('/').at(-1),bytes:statSync(p).size,sha256:hash(p)}))};
manifest.presentation={policy:'canonical-basic-raw-v2',sourceSelectionEvidenceRetained:true,correctedEntities:presentationChanges.length,verifiedIntentQueries:intentChecks.length,completeSemanticReview:false};
write(resolve(out,'candidate-manifest.json'),manifest);
write(resolve(out,'canonical-presentation-evidence.json'),{changes:presentationChanges,intentChecks,notes:['IDs, source nutrients, portions, GTINs and component references unchanged','Source selection summaries retain prior names for frozen digest evidence; master and runtime carry corrected display definitions','Generic source qualifiers separated; ambiguous product/recipe identities still require editorial review']});
write(resolve(out,'candidate-foods.json'),summary);
write(resolve(out,'candidate-recipes.json'),recipeSummary);
write(resolve(out,'candidate-meals.json'),mealSummary);
write(resolve(out,'meal-evidence.json'),{stats:mealStats,search:mealChecks,method:'authored meal portions; no externally published standard meal claim; all nutrition independently reconciled to exact child portions; no recursive expansion'});
write(resolve(out,'recipe-pending-review.json'),recipes.pending);
write(resolve(out,'recipe-evidence.json'),{stats:recipeStats,sourceReceipt:recipes.receipt,notes:['Published finished profiles remain authoritative','No invented ingredient link, batch weight or retention factor','Unresolved source ingredients retained with null Food IDs; complete components only when exact links and a positive source-model batch yield exist; component weights are raw batch grams']});
write(resolve(out,'candidate-registry.json'),candidateRegistry);
write(resolve(out,'pending-review.json'),pending);
write(resolve(out,'search-evidence.json'),{checks,plan,searchPriorities,pagination:{page1,page2,whole},verifiedBarcodeCount:commercial.selected.length});
write(resolve(out,'expansion-review.json'),{expansion,foods:genericReview.items,commercial:commercialReview.items,recipes:recipeReview.items,meals:mealReview.items,sourcePolicy:'Exact pinned records; no historical source decoder or legacy library content; no claim of universal coverage'});
write(resolve(out,'regional-coverage.json'),{note:regionalReview.evidenceNote,regions:regionalCoverage,sourceCandidates:regionalReview.sourceCandidates});
write(resolve(out,'source-inventory.json'),inventory.sort((a,b)=>a.datasetId<b.datasetId?-1:a.datasetId>b.datasetId?1:Number(a.recordId)-Number(b.recordId)).map(r=>({...r,status:sourceDisposition(r),...(sourceDisposition(r)==='exact-description-or-ndb-overlap-review'?{overlapCandidateIds:overlapFor(r)}:{})})));
console.log(JSON.stringify({status:manifest.status,entityCount,recipeStats,mealStats,priorCl2:manifest.priorCl2,priorCl1:manifest.priorCl1,proposed:manifest.proposed,selected:manifest.selected,pending:manifest.pending,internationalSelected:manifest.internationalSelected,liquidSelected:manifest.liquidSelected,pendingReasons,categories,sourceCoverage,coverage,files:manifest.files,expansion,search:checks.map(c=>({query:c.query,corrected:c.corrected,top:c.results.slice(0,3)})),previousCandidate:manifest.previousCandidate,priorCl1e:manifest.priorCl1e,sourceDispositionCounts,priorCl1b:manifest.priorCl1b,priorCl1c:manifest.priorCl1c,legacyRemoval:manifest.legacy,supplementalSources:manifest.supplementalSources,subcategories,regionalCoverage:manifest.regionalCoverage,examples:summary.filter(f=>['Egg','Banana','Chicken Breast','Milk','Olive Oil','Bitter Gourd','Moringa Leaves','Water Spinach','Black Gram','Red Lentil','Roti','Fish Sauce','Soy Sauce','Coconut Water','Soursop','Java Plum','Jute Leaves','Apple','Salmon'].includes(f.name)).map(f=>({id:f.id,name:f.name,variant:f.variety??f.component??f.fatContent,sourceId:f.source.recordId,defaultAmount:f.portion.defaultAmount,measureUnit:f.portion.unit,gramsPerMl:f.portion.densityEvidence?.gramsPerMl??null})),pendingItems:pending.map(p=>({id:p.id,name:p.name,reason:p.reason}))}));
