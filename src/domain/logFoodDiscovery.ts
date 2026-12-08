import type {Food,LogEntry,Meal} from './types';
import {savedEntryCatalogId} from './catalogReference';
import {snapshotFood} from './confirmationDraft';
import {searchFoods} from './logic';

/** Pure source-aware list model for the ONE two-page Log Food experience.
 * Data is never seeded or fabricated here; missing/removed IDs are omitted.
 * Selection into the existing review screen continues to use Food and its
 * original per100 nutrition, with the most recent logged mass when relevant.
 */
export type LogFoodResult={food:Food;loggedEntry?:LogEntry};
export type LogFoodSectionKey='previouslyLogged'|'topResults'|'foods'|'recipes'|'meals';
export type LogFoodSection={key:LogFoodSectionKey;title:string;initialCount:number;items:LogFoodResult[]};
export const LOG_FOOD_SECTION_CAPS={
 previouslyLogged:4,topResults:8,foods:4,recipes:4,meals:4
} as const;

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

/** Preserve the established searchFoods matching and ranking for each data source.
 * A section's Show More never changes another section's default cap.
 */
export function logFoodSearchSections(query:string,referenceFoods:Food[],
 userFoods:Food[],recipes:Food[],meals:Food[],
 logged:readonly LogFoodResult[]):LogFoodSection[]{
 const matching=(items:Food[])=>searchFoods(items,query,500).map(food=>({food}));
 const recentMatches=query.trim()?
  new Set(searchFoods(logged.map(row=>row.food),query,500).map(food=>food.id)):null;
 return [
  {key:'previouslyLogged',title:'Previously Logged',
   initialCount:LOG_FOOD_SECTION_CAPS.previouslyLogged,
   items:logged.filter(row=>recentMatches===null||recentMatches.has(row.food.id))},
  {key:'topResults',title:'Top Results',initialCount:LOG_FOOD_SECTION_CAPS.topResults,
   items:matching(referenceFoods)},
  {key:'foods',title:'Ingredients',initialCount:LOG_FOOD_SECTION_CAPS.foods,
   items:matching(userFoods)},
  {key:'recipes',title:'Dishes',initialCount:LOG_FOOD_SECTION_CAPS.recipes,
   items:matching(recipes)},
  {key:'meals',title:'Meals',initialCount:LOG_FOOD_SECTION_CAPS.meals,
   items:matching(meals)}
 ];
}

/** Empty results belong to the complete search, not each individual source.
 * Keep existing sections unchanged when even one source has a match.
 */
export function hasLogFoodSearchResults(sections:readonly LogFoodSection[]):boolean{
 return sections.some(section=>section.items.length>0);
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
