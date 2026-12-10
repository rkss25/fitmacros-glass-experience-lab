import {createDiscoverySearchFromIndex,discoveryKey,scoreDiscovery} from '../../scripts/catalog/discovery-query.mjs';
import {ingredientSearchMetadata,isIngredientMetadataEligible} from '../domain/ingredientSearch.mjs';
import {gtin} from '../../scripts/catalog/runtime-query.mjs';
// One existing ranker; only candidate retrieval and page hydration change.
// Native supplies metadata once and hydrates a bounded page, never the entire nutrient payload.
export function createEmbeddedCatalog(data,historical=()=>null,readFoods){
 if(data.schema!==1||!Array.isArray(data.entries)||data.entries.length!==data.count)throw Error('Invalid embedded catalog');
 const metadata=new Map(data.ingredientMetadata??(data.foods??[]).map(f=>[f.id,ingredientSearchMetadata(f)]));
 const entries=data.entries.map(e=>({...e,ingredientMetadata:metadata.get(e.id)})),entryById=new Map(entries.map(e=>[e.id,e]));
 if(entryById.size!==data.count)throw Error('Duplicate catalog IDs');
 if(!readFoods){
  // Build-time verification transport, never used by the native binding.
  if(!Array.isArray(data.foods)||data.foods.length!==data.count)throw Error('Invalid embedded foods');
  const byId=new Map(data.foods.map(f=>[f.id,f]));
  if(byId.size!==data.count||entries.some(e=>!byId.has(e.id)))throw Error('Invalid discovery IDs');
  const expand=line=>{const p=data.profiles[line.profileIndex];if(!p)throw Error('Invalid ingredient profile');const {profileIndex,...rest}=line;return {...rest,profile:p};};
  readFoods=ids=>ids.flatMap(id=>{const raw=byId.get(id);if(!raw)return [];const f={...raw};for(const key of ['recipe','dish'])if(f[key])f[key]={...f[key],ingredients:f[key].ingredients.map(expand)};return [f];});
 }
 function hydrate(ids){const result=new Map();for(let at=0;at<ids.length;at+=100){const page=ids.slice(at,at+100),allowed=new Set(page);for(const food of readFoods(page)){if(!allowed.has(food.id)||result.has(food.id))throw Error('Invalid hydrated catalog page');result.set(food.id,food);}}return result;}
 const postings=new Map(data.postings),terms=[...postings.keys()].sort(),deletions=new Map(data.deletions),barcodes=new Map(data.barcodes);
 function lookup(words,prefix){
  if(!words.length)return [];
  const groups=words.map((word,i)=>{if(!prefix||i!==words.length-1)return postings.get(word)??[];let lo=0,hi=terms.length;while(lo<hi){const mid=(lo+hi)>>>1;if(terms[mid]<word)lo=mid+1;else hi=mid;}const result=new Set();for(let i=lo;i<terms.length&&terms[i].startsWith(word);i++)for(const n of postings.get(terms[i]))result.add(n);return [...result];}).sort((a,b)=>a.length-b.length);
  let ids=new Set(groups[0]);for(const group of groups.slice(1)){const next=new Set(group);ids=new Set([...ids].filter(id=>next.has(id)));if(!ids.size)break;}return [...ids];
 }
 const makeRank=ingredientOnly=>createDiscoverySearchFromIndex((words,prefix,kind,scope)=>lookup(words,prefix).filter(i=>(kind===null||entries[i].kind===kind)&&(scope==='all'||entries[i].scope===scope)&&(!ingredientOnly||isIngredientMetadataEligible(entries[i].ingredientMetadata))).map(i=>entries[i]),
  keys=>[...new Set(keys.flatMap(k=>deletions.get(k)??[]))].sort().slice(0,256));
 const rank=makeRank(false),ingredientRank=makeRank(true);
 const overrides=new Map((data.searchOverrides??[]).map(([id,remove,set])=>[id,{remove,set}]));
 const present=(h,food)=>{if(!food)throw Error('Missing indexed catalog identity');const f={...food},patch=overrides.get(h.id);if(patch){for(const k of patch.remove)delete f[k];Object.assign(f,patch.set);}return {...f,name:h.name,subtitle:h.detail,resultQualifier:h.resultQualifier??h.detail};};
 const presentPage=hits=>{const byId=hydrate(hits.map(h=>h.id));return hits.map(h=>present(h,byId.get(h.id)));};
 const get=id=>entryById.has(id)?hydrate([id]).get(id)??null:null;
 const searchIndex={
  matches:(q,context)=>context==='ingredient'?ingredientRank.matches(q,{kind:'food'}):rank.matches(q),
  matchSaved:(q,ids)=>{
   const normalized=discoveryKey(q);
   if(normalized.length>160||new Set(normalized.split(' ')).size>12||(!normalized&&q.trim()))return [];
   return [...new Set(ids)].flatMap(id=>{
    const row=entryById.get(id);if(!row)return [];
    if(!normalized)return [{...row,resultQualifier:row.detail,matchReason:'browse',rank:[0,discoveryKey(row.name),id]}];
    const hit=scoreDiscovery(row,q)??(!/[^\p{L}\p{N}]$/u.test(q)?scoreDiscovery(row,q,true):null);
    return hit?[hit]:[];
   });
  },
  hydrate:presentPage,
 };
 return {curated:true,version:data.version,count:data.count,searchIndex,search:(q,o)=>presentPage(rank(q,o)),detail:(id,o)=>o?.historical||id.startsWith('legacy:')?historical(id):get(id)??historical(id),historical,
 barcode:value=>{const code=gtin(value);return code&&!/^0+$/.test(code)&&barcodes.has(code)?get(barcodes.get(code)):null;},
 browseDishes:q=>{let hits=[];if(q.trim()){for(let offset=0;offset<data.count;offset+=100){const page=rank(q,{kind:'recipe',scope:'supplement',limit:100,offset});hits.push(...page);if(page.length<100)break;}}else hits=entries.filter(x=>x.kind==='recipe'&&x.scope==='supplement').sort((a,b)=>a.name.localeCompare(b.name));return presentPage(hits).filter(f=>f.recipe);}};
}
