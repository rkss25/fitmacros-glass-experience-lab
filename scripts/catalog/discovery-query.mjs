// One ranking owner for both catalog collections. FTS selects narrow candidates;
// only the requested page is hydrated with nutrition and composition.
import {searchKey,deletionKeys,oneEdit} from './runtime-query.mjs';
export const discoveryKey=value=>searchKey(String(value??'').replace(/&/g,' and '));
const words=value=>discoveryKey(value).split(' ').filter(Boolean);
const unique=a=>[...new Set(a)];
const quote=w=>'"'+w.replace(/"/g,'""')+'"';
const allWords=(term,query,prefix=false)=>{const t=words(term);return query.every((w,i)=>t.some(x=>x===w||(prefix&&i===query.length-1&&x.startsWith(w))));};
const label=s=>String(s??'').trim();
const compare=(a,b)=>{for(let i=0;i<a.length;i++){if(a[i]<b[i])return -1;if(a[i]>b[i])return 1;}return 0;};
export function scoreDiscovery(row,input,prefix=false){
 const q=discoveryKey(input),w=unique(words(input));if(!w.length||row.searchable===false)return null;
 const n=discoveryKey(row.name),aliases=row.aliases??[],family=row.family??'',attributes=row.attributes??'',related=row.related??[],linked=row.ingredients??[];
 const priority=row.priority?.[q];
 const full=s=>allWords(s,w,prefix),exact=s=>allWords(s,w,false);
 const ingredient=linked.filter(x=>(x.terms??[x.name]).some(exact)).sort((a,b)=>b.weight-a.weight||a.name.localeCompare(b.name))[0];
 let tier,reason,detail=row.detail??'';
 if(!prefix&&priority!==undefined){tier=0;reason=n===q?'name':'common variant';}
 else if(n===q){tier=1;reason='name';}
 else if(aliases.some(a=>discoveryKey(a)===q)&&!(row.scope==='base'&&exact(row.name)&&n!==q)){tier=2;reason='alias';}
 else if(exact(row.name)||exact(family)){tier=3;reason='name variant';}
 else if(aliases.some(exact)){tier=4;reason='alias words';}
 else if(exact([row.name,family,attributes].join(' '))){tier=5;reason='attribute';}
 else if(related.some(exact)){tier=6;reason='related preparation';}
 else if(ingredient){tier=7;reason='ingredient';detail='Contains '+ingredient.name.charAt(0).toLowerCase()+ingredient.name.slice(1);}
 else if(prefix&&full(row.name)){tier=8;reason='typeahead';}
 else if(prefix&&[family,...aliases,attributes,...related].some(full)){tier=9;reason='typeahead';}
 else return null;
 // Priority applies to explicitly reviewed family members only. No collection-first
 // ranking, generic recipe boost, or name-only deletion. Keep specialized forms
 // behind common members and source-specific details available.
 const form=row.formRank??4,variant=row.variantRank??0;
 const rank=[tier,tier===0?priority:9999,tier===7?-(ingredient?.weight??0):0,
  row.preferred??1,form,variant,row.brand?1:0,words(row.name).length,n,row.id];
 return {...row,matchReason:reason,resultQualifier:label(detail),rank};
}
function rankedDiscovery(rows,input,prefix=false){
 return rows.map(r=>scoreDiscovery(r,input,prefix)).filter(Boolean).sort((a,b)=>compare(a.rank,b.rank));
}
function distinctGroups(hits){
 // Explicit equivalence groups only; all IDs remain independently addressable.
 const used=new Set();return hits.filter(h=>{if(!h.group)return true;if(used.has(h.group))return false;used.add(h.group);return true;});
}
export function orderedDiscovery(rows,input,prefix=false){
 return distinctGroups(rankedDiscovery(rows,input,prefix));
}
export function createDiscoverySearch(query){
 const all=(sql,params=[])=>query(sql,params);
 const rowsFor=(words,prefix,kind,scope)=>all(`select d.payload from discovery_fts f join discovery_entries d on d.row_id=f.rowid
  where discovery_fts match ? and (? is null or d.kind=?) and (?='all' or d.scope=?)`,[words.map((t,i)=>quote(t)+(prefix&&i===words.length-1?'*':'')).join(' AND '),kind,kind,scope,scope]).map(x=>JSON.parse(x.payload));
 return createDiscoverySearchFromIndex(rowsFor,keys=>all('select distinct term from discovery_deletions where signature in ('+keys.map(()=>'?').join(',')+') order by term limit 256',keys).map(r=>r.term));
}
export function createDiscoverySearchFromIndex(rowsFor,lookupSuggestions){
 const cache=new Map(); // bounded query cache, metadata only
 const empty={all:[],unique:[]};
 const collect=(input,{kind=null,scope='all'}={})=>{
  const q=discoveryKey(input),w=unique(words(input));
  if(!w.length||q.length>160||w.length>12||!['all','base','supplement'].includes(scope)||(kind!==null&&!['food','recipe','meal'].includes(kind)))return empty;
  const closed=/[^\p{L}\p{N}]$/u.test(String(input));
  const key=JSON.stringify([q,closed,kind,scope]);let cached=cache.get(key);
  if(!cached){
   let hits=rankedDiscovery(rowsFor(w,false,kind,scope),q);
   if(!hits.length&&!closed)hits=rankedDiscovery(rowsFor(w,true,kind,scope),q,true);
   // Preserve bounded one-edit fallback only after no primary matches. Do not
   // change an already valid search or use typo/prefix matching on ingredients.
   if(!hits.length&&!closed){
    for(let i=0;i<w.length&&!hits.length;i++){
     const keys=deletionKeys(w[i]);if(!keys.length)continue;
     const suggestions=lookupSuggestions(keys).filter(t=>oneEdit(w[i],t)).slice(0,8);
     const alternatives=[];
     for(const s of suggestions){const corrected=w.map((v,j)=>i===j?s:v).join(' ');
      alternatives.push(...rankedDiscovery(rowsFor(words(corrected),false,kind,scope),corrected).filter(r=>r.matchReason!=='ingredient').map(r=>({...r,matchReason:'spelling: '+corrected})));}
     const seen=new Set();hits=alternatives.sort((a,b)=>compare(a.rank,b.rank)).filter(r=>{const id=r.id;if(seen.has(id))return false;seen.add(id);return true;});
    }
   }
   cached={all:hits,unique:distinctGroups(hits)};
   cache.set(key,cached);if(cache.size>12)cache.delete(cache.keys().next().value);
  }
  return cached;
 };
 const search=(input,{kind=null,limit=30,offset=0,scope='all'}={})=>{
  if(!Number.isSafeInteger(limit)||limit<1||limit>100||!Number.isSafeInteger(offset)||offset<0)return [];
  return collect(input,{kind,scope}).unique.slice(offset,offset+limit);
 };
 // Log Food needs complete identities and ranks before any expensive nutrition
 // hydration. Other consumers retain the original grouped, bounded page API.
 search.matches=(input,options)=>collect(input,options).all;
 return search;
}
