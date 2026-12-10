// The Log Food result model is independent of rendering and nutrition hydration.
import {eligibleIngredientFood,eligibleIngredientHit} from './ingredientSearch.mjs';
import {discoveryKey,scoreDiscovery} from '../../scripts/catalog/discovery-query.mjs';

export const SEARCH_TABS=['All','Recents','Favorites'];
export const SEARCH_PAGE_SIZE=20;
const words=s=>discoveryKey(s).split(' ').filter(Boolean);
const compareRank=(a,b)=>{
 for(let i=0;i<Math.min(a.length,b.length);i++){
  if(a[i]<b[i])return -1;if(a[i]>b[i])return 1;
 }
 return a.length-b.length;
};
const validQuery=q=>q.length<=160&&new Set(words(q)).size<=12;
const identity=h=>h.group?'group:'+h.group:'id:'+h.id;
const uniqueRows=rows=>{
 const seen=new Set();return rows.filter(row=>!seen.has(row.identity)&&!!seen.add(row.identity));
};

// Personal and historical foods have no discovery metadata. Use their real
// names and stored descriptors, never fabricated aliases or nutrition.
export function matchFood(food,input){
 const q=discoveryKey(input),n=discoveryKey(food.name);
 if(!validQuery(q)||(!q&&input.trim()))return null;
 const row={id:food.id,name:food.name,detail:food.subtitle,attributes:food.subtitle,
  preparation:food.preparation,formRank:food.preparation==='raw'?0:4};
 const hit=q?(scoreDiscovery(row,input)??(!/[^\p{L}\p{N}]$/u.test(input)?scoreDiscovery(row,input,true):null)):null;
 if(q&&!hit&&!discoveryKey(food.name+' '+food.subtitle).includes(q))return null;
 return {...(hit??row),matchReason:hit?.matchReason??(q?'attribute':'browse'),
  resultQualifier:hit?.resultQualifier??food.subtitle,rank:hit?.rank??[q?9:0,n,food.id],food};
}

// In-memory legacy/USDA fallback: no arbitrary 500-row searchFoods cap and
// no extra nutrient objects. Cache only matching references for a few queries.
export function createFoodSearchIndex(foods){
 const byId=new Map(foods.map(f=>[f.id,f])),cache=new Map();
 const match=(q,items)=>items.flatMap(f=>{const h=matchFood(f,q);return h?[h]:[];});
 return {
  matches:(q,context)=>{
   if(!q.trim())return [];
   const key=JSON.stringify([q,context??'food']);
   if(cache.has(key))return cache.get(key);
   const hits=match(q,context==='ingredient'?foods.filter(eligibleIngredientFood):foods);cache.set(key,hits);if(cache.size>8)cache.delete(cache.keys().next().value);
   return hits;
  },
  matchSaved:(q,ids)=>match(q,[...new Set(ids)].flatMap(id=>byId.has(id)?[byId.get(id)]:[])),
  hydrate:hits=>hits.map(h=>h.food??byId.get(h.id)).filter(Boolean),
 };
}

// Names are the first ranking authority, even when an existing curated
// priority or historical frequency favors a different preparation.
export function relevanceTier(input,hit){
 const q=discoveryKey(input),n=discoveryKey(hit.name),w=words(q),nw=words(n);
 if(!q)return 0;
 if(n===q)return 0;
 if(hit.matchReason?.startsWith('spelling:'))return 6;
 if((' '+n+' ').includes(' '+q+' ')||n.startsWith(q+' '))return 1;
 if(w.every((t,i)=>nw.some(x=>x===t||(i===w.length-1&&x.startsWith(t)))))return 2;
 if(hit.matchReason==='alias'||hit.matchReason==='alias words')return 3;
 if(hit.matchReason==='ingredient'||hit.matchReason==='related preparation')return 5;
 return 4;
}

export function buildSearchResults(query,personalFoods,recents,favorites,index,usage=new Map(),context='food'){
 const eligible=f=>context!=='ingredient'||eligibleIngredientFood(f);
 const personal=new Map(personalFoods.filter(eligible).map(f=>[f.id,f]));
 const recent=new Map(recents.filter(r=>eligible(r.food)).map(r=>[r.food.id,r]));
 const favorite=new Map(favorites.filter(r=>eligible(r.food)).map(r=>[r.food.id,r]));
 const savedIds=[...new Set([...recent.keys(),...favorite.keys()])];
 // ONE indexed query, returning metadata for all actual matches; saved identities
 // not present in the global result set receive direct metadata lookup, not a
 // second indexed search or a truncated initial-page intersection.
 const hits=new Map();
 for(const hit of (query.trim()?index.matches(query,context):[]))if((context!=='ingredient'||eligibleIngredientHit(hit))&&!hits.has(hit.id))hits.set(hit.id,hit);
 for(const hit of index.matchSaved(query,savedIds.filter(id=>!hits.has(id))))if((context!=='ingredient'||eligibleIngredientHit(hit))&&!hits.has(hit.id))hits.set(hit.id,hit);
 for(const food of [...personal.values(),...[...recent.values()].map(r=>r.food),...[...favorite.values()].map(r=>r.food)]){
  if(hits.has(food.id))continue;
  const hit=matchFood(food,query);if(hit)hits.set(hit.id,hit);
 }
 const tier=new Map([...hits].map(([id,h])=>[id,relevanceTier(query,h)]));
 const rank=(a,b)=>compareRank(a.hit.rank,b.hit.rank)||a.hit.id.localeCompare(b.hit.id);
 const byRelevance=(a,b)=>tier.get(a.hit.id)-tier.get(b.hit.id);
 const row=(hit,stored)=>({identity:identity(hit),hit,...(stored??{}),...(stored?.food||hit.food?{food:stored?.food??hit.food}:{})});
 const all=[...hits.values()].map(h=>row(h,recent.get(h.id)??(personal.has(h.id)?{food:personal.get(h.id)}:undefined)??favorite.get(h.id)));
 const recentRows=[...recent].flatMap(([id,stored])=>hits.has(id)?[row(hits.get(id),stored)]:[]);
 const favoriteRows=[...favorite].flatMap(([id,stored])=>hits.has(id)?[row(hits.get(id),stored)]:[]);
 // Bounded personalization never crosses relevance tiers. Recent frequency
 // saturates after three actual log events; no exact-match demotion.
 const boost=r=>recent.has(r.hit.id)?6+Math.min(3,usage.get(r.hit.id)??1):favorite.has(r.hit.id)?4:personal.has(r.hit.id)?3:0;
 all.sort((a,b)=>byRelevance(a,b)||boost(b)-boost(a)||rank(a,b));
 recentRows.sort((a,b)=>byRelevance(a,b)||(b.loggedEntry?.createdAt??0)-(a.loggedEntry?.createdAt??0)||rank(a,b));
 favoriteRows.sort((a,b)=>byRelevance(a,b)||rank(a,b));
 return {All:uniqueRows(all),Recents:uniqueRows(recentRows),Favorites:uniqueRows(favoriteRows)};
}

export function searchTabCounts(results){return SEARCH_TABS.map(tab=>results[tab].length);}

// Nutrition/composition hydration is limited to the revealed page window;
// retained identities are shared across tabs for the same query only.
export function hydrateSearchWindow(index,rows,limit,cache){
 const page=rows.slice(0,limit);
 const missing=page.filter(r=>!r.food&&!cache.has(r.hit.id)).map(r=>r.hit);
 for(let at=0;at<missing.length;at+=100){
  const batch=missing.slice(at,at+100);
  for(const food of index.hydrate(batch))cache.set(food.id,food);
 }
 return page.map(r=>{
  const food=r.food??cache.get(r.hit.id);
  if(!food)throw Error('Missing indexed search identity '+r.hit.id);
  return {food,loggedEntry:r.loggedEntry,identity:r.identity};
 });
}
