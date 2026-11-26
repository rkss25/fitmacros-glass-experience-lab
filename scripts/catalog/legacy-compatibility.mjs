// Freeze the actual old catalog decoder, not the new USDA normalizer. Old values may contain
// known legacy mapping defects; these definitions are historical-only, never search-indexed.
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {stripTypeScriptTypes} from 'node:module';
import {createHash} from 'node:crypto';
import {units} from './master.mjs';
const sha=(s,algo='sha256')=>createHash(algo).update(s).digest('hex');
const blob=s=>createHash('sha1').update('blob '+Buffer.byteLength(s,'utf8')+'\0').update(s,'utf8').digest('hex');
export const legacyCatalogSourceBlob='c71ddc183465f9545309ce69a0b25d1952085571';
export const legacyTypesBlob='294f509532ecedb18adefc9b47c596a549c648c5';
export function legacyDecoderSource(source,types,packedPath){
 const block=types.match(/export const nutrientKeys\s*=\s*\[([^\]]+)\]\s*as const;/);
 if(!block)throw Error('Legacy nutrient order missing');
 const keys=[...block[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
 if(JSON.stringify(keys)!==JSON.stringify(Object.keys(units)))throw Error('Legacy nutrient order mismatch');
 const packedImport="import packedRows from './usda-bundled.generated.json';";
 const keyImport="import {nutrientKeys} from '../domain/types';";
 if(!source.includes(packedImport)||!source.includes(keyImport))throw Error('Legacy decoder imports changed');
 const code=stripTypeScriptTypes(source.replace(packedImport,'import {readFileSync} from "node:fs";\nconst packedRows=JSON.parse(readFileSync('+JSON.stringify(packedPath)+',"utf8"));').replace(keyImport,'const nutrientKeys='+JSON.stringify(keys)+';'));
 return code;
}
export async function loadLegacyDefinitions(root=process.cwd()){
 const source=readFileSync(resolve(root,'src/data/catalog.ts'),'utf8'),types=readFileSync(resolve(root,'src/domain/types.ts'),'utf8');
 if(blob(source)!==legacyCatalogSourceBlob||blob(types)!==legacyTypesBlob)throw Error('Historical decoder source changed; review baseline before migration');
 const packedPath=resolve(root,'src/data/usda-bundled.generated.json');
 const packed=readFileSync(packedPath),probe=JSON.parse(readFileSync(resolve(root,'catalog/.staging/evidence/legacy-probe.json'),'utf8'));
 if(sha(packed)!==probe.manifest.sha256||probe.legacyReferenceIds.length!==12682||probe.manifest.sha256!=='7e700208d05cceef077f98906f51019cc926990969adfb3a8e25bae511a9c278')throw Error('Legacy packed baseline mismatch');
 const tmp=mkdtempSync(resolve(root,'catalog/.staging/legacy-decoder-'));
 try{
  const path=join(tmp,'decoder.mjs');writeFileSync(path,legacyDecoderSource(source,types,packedPath));
  const mod=await import(pathToFileURL(path).href);
  const foods=mod.foodCatalog;
  if(!Array.isArray(foods)||foods.length!==12688||mod.bundledFoodCount!==12682||new Set(foods.map(f=>f.id)).size!==foods.length)throw Error('Legacy food identity count mismatch');
  const bundled=foods.filter(f=>f.id.startsWith('fdc-')).map(f=>f.id).sort();
  if(JSON.stringify(bundled)!==JSON.stringify(probe.legacyReferenceIds))throw Error('Legacy imported IDs mismatch');
  if(foods.some(f=>Object.keys(f.per100).length!==37||Object.keys(units).some(k=>!Object.hasOwn(f.per100,k))))throw Error('Legacy nutrient slots mismatch');
  const pilot=foods.find(f=>f.id==='fitmacros-egg-raw');
  if(!pilot||pilot.per100.protein!==12.56||pilot.defaultLogAmount!==50||pilot.quantityGrams!==50)throw Error('Legacy pilot definition mismatch');
  return {foods,report:{version:mod.CATALOG_VERSION,importedCount:mod.bundledFoodCount,definitionCount:foods.length,packedSha256:sha(packed),definitionsSha256:sha(JSON.stringify(foods)),decoderBlob:legacyCatalogSourceBlob,typesBlob:legacyTypesBlob}};
 }finally{rmSync(tmp,{recursive:true,force:true});}
}
