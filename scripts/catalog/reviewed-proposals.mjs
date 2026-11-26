// Resolve an explicit record/portion choice from a pinned source, never choose a food or serving automatically.
import {sourceKey} from './curate-foods.mjs';
const text=v=>typeof v==='string'&&v.trim()?v.trim():null;
const volumeLabels={ml:['ml','milliliter','millilitre'],liter:['liter','litre'],fl_oz_us:['fl oz'],tsp_us:['tsp','teaspoon'],tbsp_us:['tbsp','tablespoon','serving 1 tbsp']};
export function resolveReviewedProposals(batch,rows,lock){
 if(batch.selectionFormat!=='locked-record-portion-v1')return batch.items;
 const sources=new Map(lock.datasets.map(s=>[s.id,s]));
 const map=new Map();
 for(const r of rows){const k=sourceKey(r.datasetId,r.recordId);if(map.has(k))throw Error('Duplicate source identity '+k);map.set(k,r);}
 return batch.items.map(item=>{
  const s=item.source,p=item.portion,dataset=sources.get(s?.datasetId);
  if(!dataset||dataset.root==='SurveyFoods'||!/^[a-f0-9]{64}$/.test(dataset.sha256??'')||!/^\d+$/.test(s.recordId??'')||!Number.isSafeInteger(p?.sourcePortionId)||p.sourcePortionId<=0)throw Error('Invalid reviewed selector '+item.id);
  const r=map.get(sourceKey(s.datasetId,s.recordId));
  if(!r)throw Error('Reviewed record not present '+item.id);
  const portions=r.portionCandidates.filter(x=>x.sourcePortionId===p.sourcePortionId);
  if(portions.length!==1)throw Error('Reviewed portion not unique '+item.id);
  const chosen=portions[0];
  if(p.expectedRawWeight!=null&&chosen.gramWeight!==p.expectedRawWeight)throw Error('Reviewed source mass changed '+item.id);
  if(!Number.isFinite(chosen.amount)||chosen.amount<=0||!Number.isFinite(chosen.gramWeight)||chosen.gramWeight<=0)throw Error('Reviewed portion has invalid mass/quantity '+item.id);
  const labels=[chosen.modifier,chosen.description,chosen.measureUnit].map(text).filter(Boolean);
  const allowed=volumeLabels[p.volumeUnit]??[];
  const label=p.unit==='mL'?labels.find(l=>allowed.includes(l.toLowerCase())):labels[0];
  if(!label||p.unit==='mL'&&label.toLowerCase()==='serving 1 tbsp'&&chosen.amount!==1)throw Error('Reviewed portion has no compatible explicit label '+item.id);
  // Same exact immutable source bytes; no fuzzy description, substitute portion, or fallback amount.
  return {...item,source:{...s,description:r.description},portion:{...p,labels:[label],sourceAmount:chosen.amount,expectedGrams:chosen.gramWeight}};
 });
}
