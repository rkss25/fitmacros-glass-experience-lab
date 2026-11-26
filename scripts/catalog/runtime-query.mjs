// Pure query construction shared by the offline prototype and future native adapter.
export const normalizeText=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/ +/g,' ');
export const tokens=value=>[...new Set(normalizeText(value).split(' ').filter(Boolean))];
const quote=t=>'"'+t.replace(/"/g,'""')+'"*';
const prepared=new Set(['boiled','cooked','fried','grilled','roasted','steamed','baked','scrambled','sauteed','stewed','smoked','dried','canned','pickled','poached']);
export const hasExplicitPreparation=value=>tokens(value).some(w=>prepared.has(w));
export function searchRequest(input,{kind=null,limit=30,offset=0}={}){
 if(kind!==null&&!['food','recipe','meal'].includes(kind))throw Error('Invalid entity kind');
 if(!Number.isSafeInteger(limit)||limit<1||limit>100||!Number.isSafeInteger(offset)||offset<0)throw Error('Invalid result page');
 const key=normalizeText(input),words=tokens(key);
 if(key.length>160||words.length>12)throw Error('Search query too long');
 return {key,words,kind,limit,offset,rawPriority:hasExplicitPreparation(key)?0:1,match:words.map(quote).join(' AND '),exactMatch:words.map(w=>quote(w).slice(0,-1)).join(' AND ')};
}
export const SUMMARY='i.id,i.kind,i.name,i.category,i.preparation,i.variety,i.component,i.fat_content,i.brand,i.default_amount,i.measure_unit,p.calories,p.protein,p.carbohydrates,p.total_fat';
export const SEARCH_SQL=`select ${SUMMARY} from item_search
 join items i on i.row_id=item_search.rowid join profiles p on p.item_id=i.row_id
 where item_search match ? and (? is null or i.kind=?)
 order by case when i.name_key=? then 0 when exists(select 1 from aliases a where a.item_id=i.row_id and a.alias_key=?) then 1 else 2 end,
 case when i.row_id in (select rowid from item_search where item_search match ?) then 0 else 1 end,
 case when ?=1 and (i.name_key=? or i.name_key like ?) then 0 else 1 end,
 case when ?=1 and i.preparation='raw' then 0 when ?=1 then 1 else 0 end,
 coalesce((select sp.position from search_priority sp where sp.query_key=? and sp.item_id=i.row_id),2147483647),
 bm25(item_search,8.0,5.0,2.0),i.name_key,i.id limit ? offset ?`;
export const DETAIL_SQL='select i.*,p.* from items i join profiles p on p.item_id=i.row_id where i.id=?';
export const LEGACY_SQL='select i.id from legacy_ids l join items i on i.row_id=l.item_id where l.legacy_id=?';
export const BARCODE_SQL='select i.id from barcodes b join items i on i.row_id=b.item_id where b.gtin=?';
export function gtin(value){
 const s=String(value??'').trim();if(!/^\d{8}$|^\d{12,14}$/.test(s))return null;
 const padded=s.padStart(14,'0');let total=0;
 for(let i=0;i<13;i++)total+=Number(padded[i])*(i%2===0?3:1);
 return (10-total%10)%10===Number(padded[13])?padded:null;
}
const signatures=term=>[...new Set([term,...Array.from({length:term.length},(_,i)=>term.slice(0,i)+term.slice(i+1))])].sort();
export function deletionKeys(term){return /^[a-z0-9]{4,32}$/.test(term)?signatures(term):[];}
export function oneEdit(a,b){
 if(a===b)return false;if(Math.abs(a.length-b.length)>1)return false;
 if(a.length===b.length){const diff=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])diff.push(i);return diff.length===1||diff.length===2&&diff[1]===diff[0]+1&&a[diff[0]]===b[diff[1]]&&a[diff[1]]===b[diff[0]];}
 const [long,short]=a.length>b.length?[a,b]:[b,a];let i=0;while(i<short.length&&long[i]===short[i])i++;return long.slice(i+1)===short.slice(i);
}
export function queryParameters(r,match=r.match){return [match,r.kind,r.kind,r.key,r.key,match===r.match?r.exactMatch:match.replaceAll('\"*','\"'),r.words.length===1?1:0,r.key,r.key+' %',r.rawPriority,r.rawPriority,r.key,r.limit,r.offset];}
// Bounded typo suggestions only after an empty primary result; never alter a valid exact search.
export function typoMatch(r,lookup){
 const groups=[];
 for(let i=0;i<r.words.length;i++){
  const word=r.words[i],keys=deletionKeys(word);if(!keys.length)continue;
  const suggestions=[...new Set(lookup(keys))].filter(term=>oneEdit(word,term)).sort().slice(0,8);
  if(suggestions.length)groups.push('('+r.words.map((w,j)=>j===i?'('+[w,...suggestions].map(quote).join(' OR ')+')':quote(w)).join(' AND ')+')');
 }
 return groups.join(' OR ');
}
