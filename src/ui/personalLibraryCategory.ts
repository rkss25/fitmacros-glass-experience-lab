import type {PersonalKind} from './PersonalLibraryEditor';
import type {PersonalLibraryListItem} from './personalLibraryListing';

export type PersonalLibrarySort='recent'|'name-asc'|'name-desc';

/** Shared, non-mutating category query used by all Foods/Recipes/Meals pages.
 * Sorting never changes the persistence order or the underlying records.
 */
export function selectPersonalLibraryCategory(
 items:readonly PersonalLibraryListItem[],kind:PersonalKind,query:string,order:PersonalLibrarySort
):PersonalLibraryListItem[]{
 const search=query.trim().toLocaleLowerCase();
 return items.filter(item=>item.kind===kind&&item.name.toLocaleLowerCase().includes(search))
  .sort((a,b)=>order==='name-asc'?a.name.localeCompare(b.name)||a.id.localeCompare(b.id):
   order==='name-desc'?b.name.localeCompare(a.name)||a.id.localeCompare(b.id):
   b.updatedAt-a.updatedAt||a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
}
