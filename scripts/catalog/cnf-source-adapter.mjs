// Convert verified CNF review observations to the existing canonical source-row contract.
// No new runtime owner, automatic identity selection, or numerical nutrient transformation.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
export function adaptCnfRecord(row,source,keys){
 if(!/^\d+$/.test(row.foodCode)||!row.description||row.publicationStatus!=='review-only')throw Error('Invalid CNF row');
 if(Object.keys(row.nutrients).length!==keys.length||keys.some(k=>!Object.hasOwn(row.nutrients,k)))throw Error('CNF nutrient slot mismatch '+row.foodCode);
 const nutrients=Object.fromEntries(keys.map(k=>{
  const n=row.nutrients[k];if(n.amount!==null&&(!Number.isFinite(n.amount)||n.amount<0||!['reported','reported-zero'].includes(n.status)||n.observations.length!==1||Number(n.observations[0].Nutrient_Amount)!==n.amount))throw Error('CNF source value mismatch '+row.foodCode+' '+k);
  return [k,{amount:n.amount,method:n.amount===null?'unknown':'reported',reason:n.amount===null?n.status:null,evidence:n.observations.map(o=>({...o,sourceStatus:n.status,sourceBasis:'per100g edible portion',meaning:'published CNF value, not necessarily laboratory measured'}))}];
 }));
 const portionCandidates=row.userDefinedMeasures.map(p=>{
  if(p.typeCode!=='6'||!/^\d+$/.test(p.measureCode)||!Number.isFinite(p.numericWeight)||p.numericWeight<=0||Number(p.rawWeight)!==p.numericWeight)throw Error('Invalid CNF source measure '+row.foodCode);
  const volume=p.label.match(/^(\d+(?:\.\d+)?)\s*ml$/i);
  return {sourcePortionId:Number(p.measureCode),amount:volume?Number(volume[1]):1,gramWeight:p.numericWeight,modifier:p.label,description:p.label,measureUnit:volume?'ml':'undetermined',sourceMeasureEvidence:{datasetId:source.id,foodCode:row.foodCode,measureCode:p.measureCode,typeCode:p.typeCode,publishedLabel:p.label,publishedWeightGrams:p.rawWeight,updated:p.updated,authority:'CNF 2026 structure guide pp. 5, 16–17; user-defined measure direct gram mass'}};
 });
 return {datasetId:source.id,recordId:row.foodCode,description:row.description,ndbNumber:row.usdaNdbCode||undefined,basis:'per 100 g edible portion',nutrients,missingCore:['calories','protein','carbohydrates','total_fat'].filter(k=>nutrients[k].amount===null),portionCandidates,sourceCategory:row.group,sourceProvenance:{foodSource:row.foodSource,foodSourceCode:row.foodSourceCode,comment:row.comment,scientificName:row.scientificName}};
}
export function loadApprovedCnf(staging,source,keys){
 const report=read(resolve(staging,'evidence/cl1d-cnf/cnf-review-report.json'));
 if(source.id!=='ca-cnf-2026'||source.root!=='CNF2026'||hash(resolve(staging,source.id+'.zip'))!==source.sha256||report.archiveSha256!==source.sha256||report.foodCount!==5993||report.mappedFieldCount!==34||report.coreComplete!==5993||report.orphanNutrients.length||report.duplicateNutrientObservations.length||report.duplicateMeasureRows.length)throw Error('CNF source evidence mismatch');
 const g=report.guideEvidence;if(!g.some(x=>x.sha256===source.guideEvidence.structureSha256)||!g.some(x=>x.sha256===source.guideEvidence.usersSha256))throw Error('CNF current guide mismatch');
 const rows=read(resolve(staging,'cnf-normalized-review.json'));if(rows.length!==report.foodCount||new Set(rows.map(r=>r.foodCode)).size!==rows.length)throw Error('CNF identity count mismatch');
 return rows.map(r=>adaptCnfRecord(r,source,keys));
}
