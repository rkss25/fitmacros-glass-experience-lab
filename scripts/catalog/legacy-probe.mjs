// GitHub runner-only reproduction of the existing runtime importer with already staged, pinned source bytes.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../../',import.meta.url));
const staging=resolve(root,'catalog/.staging');
const lock=JSON.parse(readFileSync(resolve(root,'catalog/source-lock.json'),'utf8'));
if(process.env.FITMACROS_LEGACY_PROBE_CHILD==='1'){
 const allowed=new Map(lock.datasets.filter(s=>s.root!=='FoundationFoods').map(s=>[s.url,s]));
 globalThis.fetch=async url=>{
  const s=allowed.get(String(url));if(!s)throw Error('Unapproved source in legacy probe');
  const bytes=readFileSync(resolve(staging,s.id+'.zip'));
  if(createHash('sha256').update(bytes).digest('hex')!==s.sha256)throw Error('Legacy probe source checksum mismatch');
  return new Response(bytes);
 };
}else{
 const child=spawnSync(process.execPath,['--import',fileURLToPath(import.meta.url),'scripts/build-usda-catalog.mjs'],{cwd:root,env:{...process.env,FITMACROS_FORCE_USDA:'1',FITMACROS_LEGACY_PROBE_CHILD:'1'},encoding:'utf8'});
 if(child.status!==0)throw Error('Legacy importer reproduction failed: '+child.stderr+' '+child.stdout);
 const manifest=JSON.parse(readFileSync(resolve(root,'src/data/usda-coverage.generated.json'),'utf8'));
 const packed=readFileSync(resolve(root,'src/data/usda-bundled.generated.json'));
 if(createHash('sha256').update(packed).digest('hex')!==manifest.sha256)throw Error('Legacy manifest checksum mismatch');
 const rows=JSON.parse(packed);
 if(rows.length!==manifest.recordCount)throw Error('Legacy manifest count mismatch');
 const verify=spawnSync(process.execPath,['scripts/verify-usda-catalog.mjs'],{cwd:root,encoding:'utf8'});
 if(verify.status!==0)throw Error('Legacy verifier failed: '+verify.stderr+' '+verify.stdout);
 const inventory=[];
 function walk(dir){for(const name of readdirSync(resolve(root,dir)).sort()){const path=dir+'/'+name;if(statSync(resolve(root,path)).isDirectory())walk(path);else if(/\.(tsx?|jsx?)$/.test(name)){const content=readFileSync(resolve(root,path),'utf8');const hits=content.split('\n').flatMap((line,i)=>/\b(?:foodCatalog|bundledFoodCount|searchFoods|findByBarcode|ingredientReferenceFoods|collectionAsFood|recentLoggedFoods|favoriteFoods|logFoodSearchSections|libraryInterpret|suggestedFoods)\b|usda-bundled\.generated/.test(line)?[{line:i+1,text:line.trim().slice(0,240)}]:[]);if(hits.length)inventory.push({path,hits});}}}
 walk('src');walk('app');
 const report={status:'reproduced-existing-importer-not-installed-app',commit:process.env.GITHUB_SHA??null,manifest,packedBytes:packed.length,legacyReferenceIds:rows.map(r=>'fdc-'+r[0]).sort(),consumerInventory:inventory,verifierOutput:verify.stdout.trim()};
 writeFileSync(resolve(staging,'evidence/legacy-probe.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({legacyRecords:rows.length,packedBytes:packed.length,legacyVerifier:verify.stdout.trim(),consumerFiles:inventory.map(x=>x.path),legacyManifestSha256:manifest.sha256}));
}
