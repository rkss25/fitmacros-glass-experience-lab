// Source normalization only: no canonical identity, default portion or runtime publication.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {inflateRawSync} from 'node:zlib';
import {units} from './master.mjs';
const ids={protein:1003,carbohydrates:1005,total_fat:1004,fiber:1079,total_sugars:2000,added_sugars:1235,saturated_fat:1258,trans_fat:1257,monounsaturated_fat:1292,polyunsaturated_fat:1293,cholesterol:1253,water:1051,caffeine:1057,alcohol:1018,vitamin_a:1106,vitamin_c:1162,vitamin_d:1114,vitamin_e:1109,vitamin_k:1185,vitamin_b1:1165,vitamin_b2:1166,vitamin_b3:1167,vitamin_b6:1175,vitamin_b9:1190,vitamin_b12:1178,calcium:1087,iron:1089,magnesium:1090,potassium:1092,sodium:1093,zinc:1095,phosphorus:1091,selenium:1103,copper:1098};
const roots=new Set(['FoundationFoods','SRLegacyFoods','SurveyFoods']);
const unit=u=>String(u??'').trim().toLowerCase().replace(/[µμ]/g,'u');
const numeric=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
const nameMatches={1106:/retinol activity equivalents|\brae\b/i,1190:/\bdfe\b|dietary folate equivalents/i,1114:/vitamin d.*d2.*d3/i,1005:/carbohydrate,? by difference/i,2047:/atwater general factor/i,2048:/atwater specific factor/i,1008:/^energy$/i,1063:/^sugars, total$/i,2000:/^total sugars$/i};
export function normalizeFood(raw,source){
 if(!(roots.has(source.root)||source.root==='BrandedFoods')||!Number.isSafeInteger(raw.fdcId)||raw.fdcId<=0||typeof raw.description!=='string'||!raw.description.trim()||!Array.isArray(raw.foodNutrients))throw Error('Invalid USDA food record');
 const index=new Map();
 for(const item of raw.foodNutrients){const id=item?.nutrient?.id;if(!Number.isSafeInteger(id))continue;const rows=index.get(id)??[];rows.push(item);index.set(id,rows);}
 const issues=[],nutrients={};
 const unknown=(reason,evidence=[])=>({amount:null,method:'unknown',reason,evidence});
 for(const [key,canonicalUnit] of Object.entries(units)){
  const candidates=key==='calories'?(source.root==='FoundationFoods'?[2048,2047,1008]:[1008]):key==='total_sugars'&&source.root==='FoundationFoods'?[2000,1063]:ids[key]?[ids[key]]:[];
  let result=unknown(candidates.length?'not_reported':'unapproved_mapping');
  for(const id of candidates){
   const rows=index.get(id);if(!rows?.length)continue;
   const evidence=rows.map(r=>({id,name:r.nutrient.name??null,unit:r.nutrient.unitName??null,amount:r.amount??null,loq:r.loq??null,derivation:r.foodNutrientDerivation?.code??null}));
   const expected=canonicalUnit.split(' ')[0];
   if(rows.some(r=>unit(r.nutrient.unitName)!==expected||nameMatches[id]&&!nameMatches[id].test(r.nutrient.name??''))){result=unknown('definition_or_unit_mismatch',evidence);issues.push({key,reason:result.reason});break;}
   if(rows.some(r=>r.loq!=null&&(!numeric(r.loq)||r.loq>0))){result=unknown('quantification_limit',evidence);issues.push({key,reason:result.reason});break;}
   if(rows.some(r=>!numeric(r.amount))||rows.some(r=>r.amount!==rows[0].amount)){result=unknown('invalid_or_conflicting_values',evidence);issues.push({key,reason:result.reason});break;}
   result={amount:rows[0].amount,method:'reported',evidence};break;
  }
  nutrients[key]=result;
 }
 const portionCandidates=(Array.isArray(raw.foodPortions)?raw.foodPortions:[]).filter(p=>numeric(p.gramWeight)&&p.gramWeight>0).map(p=>({sourcePortionId:p.id??null,gramWeight:p.gramWeight,amount:p.amount??null,measureUnit:p.measureUnit?.name??null,modifier:p.modifier??null,description:p.portionDescription??null}));
 const missingCore=['calories','protein','carbohydrates','total_fat'].filter(k=>nutrients[k].amount===null);
 return {datasetId:source.id,recordId:String(raw.fdcId),description:raw.description.trim(),ndbNumber:raw.ndbNumber??null,foodCode:raw.foodCode??null,basis:'per 100 g edible portion',nutrients,portionCandidates,missingCore,issues};
}
// Read only SHA-pinned official JSON archives. ZIP central directory supports multiple members;
// reject ZIP64, encrypted entries and ambiguous JSON roots instead of guessing.
export function loadPinnedArchive(path,source){
 if(!roots.has(source.root)||!/^[a-f0-9]{64}$/.test(source.sha256??''))throw Error('Unpinned source: '+source.id);
 const bytes=readFileSync(path);if(createHash('sha256').update(bytes).digest('hex')!==source.sha256)throw Error('Source checksum mismatch: '+source.id);
 let end=-1;for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--){if(bytes.readUInt32LE(i)===0x06054b50&&i+22+bytes.readUInt16LE(i+20)===bytes.length){end=i;break;}}
 if(end<0||bytes.readUInt16LE(end+4)!==0||bytes.readUInt16LE(end+6)!==0)throw Error('Unsupported ZIP layout');
 const count=bytes.readUInt16LE(end+10);let at=bytes.readUInt32LE(end+16);const matches=[];
 if(count===65535||at===0xffffffff)throw Error('ZIP64 not supported');
 for(let i=0;i<count;i++){
  if(at+46>bytes.length||bytes.readUInt32LE(at)!==0x02014b50)throw Error('Invalid ZIP central entry');
  const flag=bytes.readUInt16LE(at+8),method=bytes.readUInt16LE(at+10),size=bytes.readUInt32LE(at+20),expected=bytes.readUInt32LE(at+24),nl=bytes.readUInt16LE(at+28),el=bytes.readUInt16LE(at+30),cl=bytes.readUInt16LE(at+32),offset=bytes.readUInt32LE(at+42),name=bytes.toString('utf8',at+46,at+46+nl);
  at+=46+nl+el+cl;
  if(!/\.json$/i.test(name))continue;
  if(flag&1||offset+30>bytes.length||bytes.readUInt32LE(offset)!==0x04034b50||expected>500_000_000)throw Error('Unsupported ZIP JSON entry');
  const start=offset+30+bytes.readUInt16LE(offset+26)+bytes.readUInt16LE(offset+28);
  if(start+size>bytes.length)throw Error('Truncated ZIP entry');
  const compressed=bytes.subarray(start,start+size),data=method===0?compressed:method===8?inflateRawSync(compressed,{maxOutputLength:500_000_000}):null;
  if(!data||data.length!==expected)throw Error('Invalid ZIP JSON size');
  const root=JSON.parse(data.toString('utf8'));
  if(Array.isArray(root[source.root]))matches.push(root[source.root]);
 }
 if(matches.length!==1||matches[0].length===0)throw Error('Missing or ambiguous USDA root: '+source.root);
 return matches[0];
}
export function normalizeArchive(path,source){
 const seen=new Set();return loadPinnedArchive(path,source).map(raw=>{const row=normalizeFood(raw,source);if(seen.has(row.recordId))throw Error('Duplicate FDC ID: '+row.recordId);seen.add(row.recordId);return row;}).sort((a,b)=>Number(a.recordId)-Number(b.recordId));
}
