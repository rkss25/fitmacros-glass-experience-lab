/**
 * Verified USDA FoodData Central bulk-import pipeline.
 * Runs once at npm install; generates a LOCAL bundled JSON module, not an API runtime dependency.
 * Archive sources: FNDDS 2021-2023 (Oct 2024) and SR Legacy (Apr 2018).
 * All nutrient amounts are published per 100 g and are *not* re-estimated.
 */
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {inflateRawSync} from 'node:zlib';
import path from 'node:path';
const DIR=path.resolve('src/data');
const OUT=path.join(DIR,'usda-bundled.generated.json');
const MANIFEST=path.join(DIR,'usda-coverage.generated.json');
const SAMPLES=[
 {type:'FNDDS',url:'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_json_2024-10-31.zip',root:'SurveyFoods',release:'USDA FNDDS 2021–2023 (October 2024)'},
 {type:'SR',url:'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_json_2018-04.zip',root:'SRLegacyFoods',release:'USDA SR Legacy (April 2018)'}
];
const KEYS=['calories','protein','carbohydrates','total_fat','fiber','total_sugars','added_sugars',
 'sugar_alcohols','net_carbs','saturated_fat','trans_fat','monounsaturated_fat',
 'polyunsaturated_fat','cholesterol','water','caffeine','alcohol','vitamin_a','vitamin_c',
 'vitamin_d','vitamin_e','vitamin_k','vitamin_b1','vitamin_b2','vitamin_b3',
 'vitamin_b6','vitamin_b9','vitamin_b12','calcium','iron','magnesium','potassium',
 'sodium','zinc','phosphorus','selenium','copper'];
// Use only exact FoodData Central nutrient IDs; no synthetic values for added sugars,
// sugar alcohols, or net carbohydrates where the survey/legacy source lacks them.
const IDS={calories:1008,protein:1003,carbohydrates:1005,total_fat:1004,fiber:1079,
 total_sugars:2000,added_sugars:1235,sugar_alcohols:1085,saturated_fat:1258,trans_fat:1257,
 monounsaturated_fat:1292,polyunsaturated_fat:1293,cholesterol:1253,water:1051,caffeine:1057,
 alcohol:1018,vitamin_a:1106,vitamin_c:1162,vitamin_d:1114,vitamin_e:1109,
 vitamin_k:1185,vitamin_b1:1165,vitamin_b2:1166,vitamin_b3:1167,
 vitamin_b6:1175,vitamin_b9:1177,vitamin_b12:1178,
 calcium:1087,iron:1089,magnesium:1090,potassium:1092,sodium:1093,
 zinc:1095,phosphorus:1091,selenium:1103,copper:1098};
const MG=new Set(['cholesterol','caffeine','vitamin_c','vitamin_e','vitamin_b1','vitamin_b2',
 'vitamin_b3','vitamin_b6','calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','copper']);
const UG=new Set(['vitamin_a','vitamin_d','vitamin_k','vitamin_b9','vitamin_b12','selenium']);
function extractFirstEntry(buffer){
 // Standard ZIP central directory (1 file in each official archive).
 let end=-1;
 for(let i=buffer.length-22;i>=Math.max(0,buffer.length-65557);i--){
  if(buffer.readUInt32LE(i)===0x06054b50){end=i;break;}
 }
 if(end<0)throw Error('USDA archive has no ZIP central directory');
 const count=buffer.readUInt16LE(end+10),at=buffer.readUInt32LE(end+16);
 if(count!==1||buffer.readUInt32LE(at)!==0x02014b50)throw Error('Unexpected USDA ZIP archive layout');
 const size=buffer.readUInt32LE(at+20),expected=buffer.readUInt32LE(at+24);
 const local=buffer.readUInt32LE(at+42);
 if(buffer.readUInt32LE(local)!==0x04034b50)throw Error('Bad USDA archive local header');
 const method=buffer.readUInt16LE(local+8);
 const begin=local+30+buffer.readUInt16LE(local+26)+buffer.readUInt16LE(local+28);
 const compressed=buffer.subarray(begin,begin+size);
 const uncompressed=method===8?inflateRawSync(compressed):method===0?compressed:null;
 if(!uncompressed||uncompressed.length!==expected)throw Error('USDA ZIP decompression length mismatch');
 return uncompressed;
}
function toPacked(food,source){
 const name=String(food.description??'').trim().replace(/\s+/g,' ');
 if(!name||name.length>185||name==='Milk, human'||source.type==='FNDDS'&&/\bNFS\b/i.test(name))return null;
 const available=new Map();
 for(const item of food.foodNutrients??[]){
  if(typeof item?.nutrient?.id==='number'&&typeof item?.amount==='number'
   &&Number.isFinite(item.amount)&&item.amount>=0){
   available.set(item.nutrient.id,[item.amount,item.nutrient.unitName]);
  }
 }
 if(![1003,1004,1005,1008].every(id=>available.has(id))||available.size<24)return null;
 if(available.get(1008)[0]>950)return null;
 const values=KEYS.map(k=>{
  const nutrient=available.get(IDS[k]);
  if(!nutrient)return null;
  const unit=UG.has(k)?'µg':MG.has(k)?'mg':k==='calories'?'kcal':'g';
  if(nutrient[1]!==unit)throw Error('USDA unit mismatch: '+food.fdcId+' '+k+' '+nutrient[1]+' expected '+unit);
  return nutrient[0];
 });
 if(!Number.isSafeInteger(food.fdcId))throw Error('Invalid USDA FDC ID');
 return [food.fdcId,name,source.type==='FNDDS'?1:0,values];
}
async function fetchOfficialArchive(url){
 let error;
 for(let attempt=1;attempt<=4;attempt++){
  try{
   const response=await fetch(url,{signal:AbortSignal.timeout(120000)});
   if(!response.ok)throw Error('HTTP '+response.status);
   return Buffer.from(await response.arrayBuffer());
  }catch(cause){
   error=cause;
   if(attempt===4)break;
   const delayMs=1500*attempt*attempt;
   console.warn('USDA source temporarily unavailable (attempt '+attempt+'/4). Retrying in '+delayMs+'ms.');
   await new Promise(resolve=>setTimeout(resolve,delayMs));
  }
 }
 throw Error('Official USDA archive unavailable: '+url+'; '+String(error));
}
async function run(){
 if(existsSync(OUT)&&existsSync(MANIFEST)&&process.env.FITMACROS_FORCE_USDA!=='1'){
  const data=JSON.parse(readFileSync(MANIFEST,'utf8'));
  const buf=readFileSync(OUT);
  if(data.recordCount>=10000&&data.sha256===createHash('sha256').update(buf).digest('hex')){
   console.log('Verified existing local USDA catalog: '+data.recordCount+' records');return;
  }
 }
 mkdirSync(DIR,{recursive:true});
 const byId=new Map(),rawArchives=[];
 for(const source of SAMPLES){
  console.log('Fetching frozen '+source.release+' bulk archive');
  const bytes=await fetchOfficialArchive(source.url);
  const zipSha256=createHash('sha256').update(bytes).digest('hex');
  const unzipped=extractFirstEntry(bytes);
  const root=JSON.parse(unzipped.toString('utf8'))[source.root];
  if(!Array.isArray(root))throw Error('Missing '+source.root+' in USDA archive');
  let selected=0;
  for(const raw of root){const result=toPacked(raw,source);if(result&&!byId.has(result[0])){byId.set(result[0],result);selected++;}}
  rawArchives.push({source:source.release,url:source.url,zipSha256,rawRecords:root.length,selected});
 }
 const list=[...byId.values()].sort((a,b)=>a[1].localeCompare(b[1])||a[0]-b[0]);
 if(list.length<10000)throw Error('USDA dataset unexpectedly too small: '+list.length);
 const coverage={};
 KEYS.forEach((key,i)=>coverage[key]=list.filter(row=>row[3][i]!==null).length);
 const data=Buffer.from(JSON.stringify(list));
 const manifest={recordCount:list.length,sourceUnit:'per 100 g',nutrientFields:KEYS,
  sourceArchives:rawArchives,coverage,barcodes:'not present in these non-branded USDA source sets',
  notes:'Unknown is null. FNDDS dishes are prepared-food nutrient records, not recipes with ingredient instructions.',
  sha256:createHash('sha256').update(data).digest('hex')};
 writeFileSync(OUT,data);writeFileSync(MANIFEST,JSON.stringify(manifest,null,2)+'\n');
 console.log('Bundled '+list.length+' USDA foods ('+data.length+' bytes).');
}
run().catch(e=>{console.error('USDA import FAILED: '+e.message);process.exitCode=1;});
