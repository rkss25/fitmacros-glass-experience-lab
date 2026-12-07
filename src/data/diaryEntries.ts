import type {DemoState,LogEntry} from '../domain/types';

/** Persistent edits use log IDs, including IDs originally supplied by immutable demo history.
 * The last edit for an ID wins; no new ID or nutrient calculation is introduced. */
export function upsertStoredEntries(stored:LogEntry[],updates:LogEntry[]):LogEntry[]{
 if(!updates.length)return stored;
 const pending=new Map<string,LogEntry>(updates.map(entry=>[entry.id,entry]));
 const replaced=stored.map(entry=>{
  const next=pending.get(entry.id);
  if(!next)return entry;
  pending.delete(entry.id);
  return next;
 });
 return [...replaced,...pending.values()];
}

/** The rendered diary overlays persisted edits on generated history.
 * A moved historical entry must appear once at its new destination, never at its source. */
export function visibleDiaryEntries(state:Pick<DemoState,'entries'|'deletedDemoEntryIds'>,
 history:LogEntry[]):LogEntry[]{
 const deleted=new Set(state.deletedDemoEntryIds??[]);
 const overridden=new Set(state.entries.map(e=>e.id));
 return [...history.filter(e=>!deleted.has(e.id)&&!overridden.has(e.id)),...state.entries];
}

/** Delete stored overrides and tombstone generated history IDs together.
 * Retained entries keep their complete immutable nutrient snapshots. */
export function removeStoredEntries(current:DemoState,ids:string[]):DemoState{
 const removed=new Set(ids),hidden=ids.filter(id=>id.startsWith('demo-history-'));
 return {...current,entries:current.entries.filter(x=>!removed.has(x.id)),
  deletedDemoEntryIds:hidden.length?[...new Set([...(current.deletedDemoEntryIds??[]),...hidden])]:current.deletedDemoEntryIds};
}
