// Pure query construction shared by the offline prototype and future native adapter.
export const normalizeText=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/ +/g,' ');
export const tokens=value=>[...new Set(normalizeText(value).split(' ').filter(Boolean))];
// Conservative food vocabulary inflection. Do not stem brands, regional names,
 // or unrelated words (e.g. bass, couscous, hummus, molasses).
const plurals=Object.fromEntries(('potatoes:potato tomatoes:tomato eggs:egg apples:apple bananas:banana carrots:carrot onions:onion oranges:orange lemons:lemon limes:lime pears:pear peaches:peach plums:plum cherries:cherry strawberries:strawberry blueberries:blueberry blackberries:blackberry raspberries:raspberry cranberries:cranberry berries:berry grapes:grape mangoes:mango mangos:mango avocados:avocado pineapples:pineapple papayas:papaya melons:melon watermelons:watermelon apricots:apricot figs:fig dates:date raisins:raisin almonds:almond walnuts:walnut cashews:cashew pistachios:pistachio hazelnuts:hazelnut pecans:pecan nuts:nut seeds:seed beans:bean chickpeas:chickpea peas:pea lentils:lentil peppers:pepper cucumbers:cucumber mushrooms:mushroom cabbages:cabbage squashes:squash pumpkins:pumpkin turnips:turnip radishes:radish beets:beet leeks:leek shallots:shallot artichokes:artichoke yams:yam olives:olive oysters:oyster clams:clam mussels:mussel scallops:scallop prawns:prawn shrimps:shrimp crabs:crab lobsters:lobster sardines:sardine anchovies:anchovy chickens:chicken breasts:breast drumsticks:drumstick thighs:thigh wings:wing steaks:steak ribs:rib chops:chop sausages:sausage fillets:fillet filets:fillet rolls:roll buns:bun tortillas:tortilla noodles:noodle pancakes:pancake waffles:waffle biscuits:biscuit crackers:cracker cookies:cookie cakes:cake muffins:muffin sandwiches:sandwich burgers:burger salads:salad soups:soup stews:stew sauces:sauce curries:curry fries:fries dumplings:dumpling wraps:wrap').split(' ').map(s=>s.split(':')));
export const searchKey=value=>normalizeText(value).split(' ').map(w=>plurals[w]??w).join(' ');
export const searchTokens=value=>[...new Set(searchKey(value).split(' ').filter(Boolean))];
const quote=t=>'"'+t.replace(/"/g,'""')+'"*';
const cooking=new Set(['boiled','cooked','fried','grilled','roasted','steamed','baked','scrambled','sauteed','stewed','poached','mashed','braised','broiled','microwaved','toasted']);
const preserved=new Set(['smoked','dried','canned','pickled','frozen','fermented','dehydrated']);
const prepared=new Set([...cooking,...preserved]);
const formTerms=new Set([...prepared,'raw','fresh','whole','unprepared','uncooked','peeled','skinless','boneless']);
export const hasExplicitPreparation=value=>tokens(value).some(w=>prepared.has(w));
export function searchRequest(input,{kind=null,limit=30,offset=0}={}){
 if(kind!==null&&!['food','recipe','meal'].includes(kind))throw Error('Invalid entity kind');
 if(!Number.isSafeInteger(limit)||limit<1||limit>100||!Number.isSafeInteger(offset)||offset<0)throw Error('Invalid result page');
 const key=searchKey(input),words=searchTokens(key);
 if(key.length>160||words.length>12)throw Error('Search query too long');
 const explicitCooking=words.some(w=>cooking.has(w))&&!words.some(w=>w==='raw'||w==='uncooked'||w==='unprepared');
 const root=words.filter(w=>!formTerms.has(w)).join(' ');
 return {key,root:root||key,words,kind,limit,offset,explicitCooking,rawPriority:hasExplicitPreparation(key)?0:1,match:words.map(quote).join(' AND '),exactMatch:words.map(w=>quote(w).slice(0,-1)).join(' AND ')};
}
export const SUMMARY='i.id,i.kind,i.name,i.category,i.preparation,i.variety,i.component,i.fat_content,i.brand,i.default_amount,i.measure_unit,p.calories,p.protein,p.carbohydrates,p.total_fat';
export const SEARCH_SQL=`select ${SUMMARY} from item_search
 join items i on i.row_id=item_search.rowid join profiles p on p.item_id=i.row_id
 where item_search match ? and (? is null or i.kind=?)
 order by
 case when i.name_key=? then 0 when exists(select 1 from aliases a where a.item_id=i.row_id and a.alias_key=?) then 1 else 2 end,
 case when i.row_id in (select rowid from item_search where item_search match ?) then 0 else 1 end,
 case when ?=1 and i.kind='recipe' then 0 when ?=1 then 1 else 0 end,
 case when i.row_id in (select rowid from item_search where item_search match ?) then 0 else 1 end,
 case when i.name_key=? then 0 when i.name_key like ? then 1 else 2 end,
 case when ?=1 then case when i.kind='recipe' then 0 when i.kind='food' and i.brand is null then 1 when i.kind='food' then 2 else 3 end else
 case when i.kind='food' and i.brand is null then 0 when i.kind='food' then 1 when i.kind='recipe' then 2 else 3 end end,
 case when ?=1 then i.form_rank else 0 end,
 coalesce((select sp.position from search_priority sp where sp.query_key=? and sp.item_id=i.row_id),2147483647),
 case when ?=1 then i.variant_rank else 0 end,
 case when ?=1 then length(i.name_key)-length(replace(i.name_key,' ','')) else 0 end,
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
export function queryParameters(r,match=r.match){return [match,r.kind,r.kind,r.key,r.key,match===r.match?r.exactMatch:match.replaceAll('"*','"'),r.explicitCooking?1:0,r.explicitCooking?1:0,'name : ('+(match===r.match?r.exactMatch:match.replaceAll('"*','"'))+')',r.root,r.root+' %',r.explicitCooking?1:0,r.rawPriority,r.rawPriority?r.root:r.key,r.rawPriority,r.explicitCooking?1:0,r.limit,r.offset];}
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
