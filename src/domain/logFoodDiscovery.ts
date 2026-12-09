import type {Food,LogEntry,Meal} from './types';
import {savedEntryCatalogId} from './catalogReference';
import {snapshotFood} from './confirmationDraft';

/** Pure source-aware list model for the ONE two-page Log Food experience.
 * Data is never seeded or fabricated here; missing/removed IDs are omitted.
 * Selection into the existing review screen continues to use Food and its
 * original per100 nutrition, with the most recent logged mass when relevant.
 */
export type LogFoodResult={food:Food;loggedEntry?:LogEntry};
/** Generated example entries are not user logging events. */
export function isActualLoggedEntry(entry:LogEntry):boolean{
 return !entry.id.startsWith('demo-history-')&&!entry.id.startsWith('seed-');
}

export function recentLoggedFoods(entries:readonly LogEntry[],foods:readonly Food[],curated=false):LogFoodResult[]{
 const lookup=new Map(foods.map(food=>[food.id,food]));
 const seen=new Set<string>();
 // Demo history and built-in seed rows are not actual user logging events.
 // The persisted Log Food and Manual Entry flows create ordinary log IDs.
 return entries.filter(isActualLoggedEntry).sort((a,b)=>b.createdAt-a.createdAt).flatMap(entry=>{
  const id=savedEntryCatalogId(entry,curated);
  if(seen.has(id))return [];
  seen.add(id);
  const food=lookup.get(id);
  return food?[{food,loggedEntry:entry}]:[];
 });
}

export function favoriteFoods(ids:readonly string[],foods:readonly Food[],entries:readonly LogEntry[]=[],curated=false):LogFoodResult[]{
 const lookup=new Map(foods.map(food=>[food.id,food]));
 const snapshots=new Map<string,LogEntry>();
 for(const entry of entries.filter(isActualLoggedEntry).sort((a,b)=>b.createdAt-a.createdAt)){
  const id=savedEntryCatalogId(entry,curated);if(!snapshots.has(id))snapshots.set(id,entry);
 }
 return [...new Set(ids)].flatMap<LogFoodResult>(id=>{
  const food=lookup.get(id);
  if(food)return [{food}];
  const loggedEntry=snapshots.get(id);
  return loggedEntry?[{food:{...snapshotFood(loggedEntry),id},loggedEntry}]:[];
 });
}

export function reviewHasUnsavedChanges(screen:string,meal:Meal,portions:readonly string[],
 baseline:{meal:Meal;portions:readonly string[]}):boolean{
 if(screen!=='review')return false;
 if(meal!==baseline.meal||portions.length!==baseline.portions.length)return true;
 return portions.some((portion,index)=>{
  const before=baseline.portions[index]??'';
  const current=portion.trim();
  // Numeric presentation changes such as '100' -> '100.0' are not edits.
  if(current===before.trim())return false;
  const a=Number(current),b=Number(before.trim());
  return current===''||!Number.isFinite(a)||!Number.isFinite(b)||a!==b;
 });
}

/** One predictable Back decision for both native Search-role and /log-entry.
 * Merely typing or browsing is NEVER a discard-worthy edit.
 */
export function logFoodBackTarget(screen:string,dirty:boolean):
 'discardReview'|'leaveReview'|'pageOne'|'close'{
 if(screen==='review')return dirty?'discardReview':'leaveReview';
 return screen==='search'?'pageOne':'close';
}
