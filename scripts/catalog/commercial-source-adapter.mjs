// Explicit label-backed commercial candidates. No auto-import, invented portions or inferred market.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {normalizeFood} from './normalize.mjs';
import {gtin,normalizeText} from './runtime-query.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
export function loadCommercialCandidates(staging,source,selection,registry,taxonomy){
 const dir=resolve(staging,'evidence/branded-review');
 const receipt=read(resolve(dir,'branded-review-receipt.json'));
 if(receipt.status!=='inspected-not-approved'||receipt.actualSha256!==source.sha256||receipt.bytes!==source.bytes||receipt.url!==source.url)throw Error('Commercial archive pin mismatch');
 const inventory=read(resolve(dir,'branded-candidate-inventory.json'));
 if(inventory.length!==receipt.targetedRecords||new Set(inventory.map(x=>String(x.fdcId))).size!==inventory.length)throw Error('Commercial inventory mismatch');
 const records=new Map(inventory.map(x=>[String(x.fdcId),x])),registered=new Map(registry.identities.map(x=>[x.id,x]));
 const ids=new Set(),keys=new Set(),codes=new Set(),selected=[];
 for(const item of selection.items){
  const r=records.get(item.recordId),reg=registered.get(item.id),[family,child,...extra]=item.category.split('/');
  if(!reg||reg.kind!=='food'||reg.identityKey!==item.identityKey||!['reserved','active'].includes(reg.status)||ids.has(item.id)||keys.has(item.identityKey)||extra.length||!taxonomy.families[family]?.includes(child)||!normalizeText(item.name)||!normalizeText(item.brand))throw Error('Unregistered commercial identity '+item.id);
  if(!r||r.status!=='structural-gates-pass-semantic-review-required'||r.reviewReasons.length||r.sourceGtinRecordCount!==1||r.marketCountry!==item.market||!r.publicationDate||r.discontinuedDate||!Number.isFinite(r.servingSize)||r.servingSize<=0||r.servingSize>5000||!['g','gram','grams'].includes(String(r.servingSizeUnit).toLowerCase()))throw Error('Commercial eligibility mismatch '+item.recordId);
  const brandText=normalizeText([r.brandName,r.brandOwner,r.description].filter(Boolean).join(' '));
  if(!brandText.includes(normalizeText(item.brand)))throw Error('Commercial brand mismatch '+item.recordId);
  const code=gtin(r.gtinUpc);
  if(!code||code!==r.normalizedGtin||codes.has(code))throw Error('Commercial GTIN conflict '+item.recordId);
  const n=normalizeFood({...r,foodNutrients:r.rawFoodNutrients},source);
  if(n.missingCore.length)throw Error('Commercial core normalization mismatch '+item.recordId);
  const commercial={archiveSha256:source.sha256,recordId:item.recordId,gtin:code,sourceGtin:r.gtinUpc,market:r.marketCountry,publicationDate:r.publicationDate,modifiedDate:r.modifiedDate,availableDate:r.availableDate,brandName:r.brandName,brandOwner:r.brandOwner,description:r.description,ingredients:r.ingredients,servingSize:r.servingSize,servingSizeUnit:r.servingSizeUnit,householdServingFullText:r.householdServingFullText,dataSource:r.dataSource};
  const portionEvidence={basis:'USDA Branded published gram serving',datasetId:source.id,recordId:item.recordId,sourceGramWeight:r.servingSize,sourceServingUnit:r.servingSizeUnit,sourceLabel:r.householdServingFullText??null,defaultAmount:r.servingSize,unit:'g',commercial};
  selected.push({...item,aliases:[],preparation:null,variety:null,component:null,fatContent:null,defaultAmount:r.servingSize,measureUnit:'g',gramsPerMl:null,densityEvidence:null,portionEvidence,source:{...n,basis:'per 100 g; USDA normalized product label',commercial}});
  ids.add(item.id);keys.add(item.identityKey);codes.add(code);
 }
 return {selected,receipt};
}
