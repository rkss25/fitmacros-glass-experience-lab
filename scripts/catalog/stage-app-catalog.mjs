// Packaging of the exact verified compiled artifact, NOT source acquisition/normalization.
import {readFileSync,writeFileSync,mkdirSync,renameSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
const root=process.cwd();
const read=p=>JSON.parse(readFileSync(resolve(root,p),'utf8'));
const lock=read('catalog/app-runtime-lock.json');
if(lock.status==='retired: clean replacement required')throw Error('CL-3 legacy-bearing runtime retired by user. Finish and review the clean curated library before staging an iOS build.');
const arg=process.argv[2];
if(!arg||process.argv.length!==3)throw Error('Usage: node scripts/catalog/stage-app-catalog.mjs /path/to/candidate-runtime.db');
const bytes=readFileSync(arg);
if(bytes.length!==lock.runtimeBytes||createHash('sha256').update(bytes).digest('hex')!==lock.runtimeSha256)throw Error('Incorrect catalog asset; use exact verified CL-3 artifact');
const db=new DatabaseSync(arg,{readOnly:true});
try{
 if(db.prepare('pragma integrity_check').get().integrity_check!=='ok'||db.prepare('pragma foreign_key_check').all().length)throw Error('Invalid database integrity');
 if(db.prepare('pragma user_version').get().user_version!==lock.sqliteUserVersion)throw Error('Invalid schema version');
 const meta=Object.fromEntries(db.prepare('select key,value from catalog_meta').all().map(r=>[r.key,r.value]));
 if(meta.version!==lock.version||meta.mode!=='curated'||meta.nutrientBasis!=='per100g')throw Error('Invalid catalog metadata');
 for(const kind of ['food','recipe','meal'])if(db.prepare('select count(*) n from items where kind=?').get(kind).n!==lock.counts[kind])throw Error('Invalid '+kind+' count');
 if(db.prepare('select count(*) n from compatibility_foods').get().n!==lock.counts.compatibility||db.prepare('select count(*) n from barcodes').get().n!==lock.counts.barcodes)throw Error('Invalid reference or barcode count');
}finally{db.close();}
const sdk=read('node_modules/expo/package.json').version,sqlite=read('node_modules/expo-sqlite/package.json').version;
if(!sdk.startsWith('58.')||!/^58\.0\.\d+$/.test(sqlite)||Number(sqlite.split('.')[2])<18)throw Error('SDK 58 and documented expo-sqlite ~58.0.18 required; check npx expo install --check');
if(existsSync('metro.config.js')||existsSync('metro.config.ts'))throw Error('Unexpected Metro config; merge .db asset extension before activation');
mkdirSync('assets/catalog',{recursive:true});
const target='assets/catalog/cl3-meals-candidate-v1.db',binding='src/data/catalogBinding.ios.tsx';
writeFileSync(target+'.tmp',bytes);renameSync(target+'.tmp',target);
writeFileSync(binding+'.tmp',readFileSync('catalog/native-binding-template.tsx.txt'));renameSync(binding+'.tmp',binding);
console.log('Staged exact '+lock.version+' '+lock.runtimeSha256+' using Expo '+sdk+' / SQLite '+sqlite+'. Native build and device validation still required.');
