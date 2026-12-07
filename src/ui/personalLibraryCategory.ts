import type {PersonalKind} from './PersonalLibraryEditor';
import type {PersonalLibraryListItem} from './personalLibraryListing';

/** Presentation-only taxonomy; persisted Food and Recipe identities are unchanged. */
export const personalLibraryPresentation={
 Foods:{title:'Ingredients',singular:'Ingredient',slug:'ingredients',emptyDescription:'Ingredients saved to your library will appear here.'},
 Recipes:{title:'Dishes',singular:'Dish',slug:'dishes',emptyDescription:'Your saved dishes will appear here.'},
 Meals:{title:'Meals',singular:'Meal',slug:'meals',emptyDescription:'Your saved meals will appear here.'}
} as const satisfies Record<PersonalKind,{title:string;singular:string;slug:string;emptyDescription:string}>;

export function personalLibraryKindFromSlug(value:string|string[]|undefined):PersonalKind|null{
 if(typeof value!=='string')return null;
 const slug=value.toLowerCase();
 return (Object.keys(personalLibraryPresentation) as PersonalKind[]).find(kind=>
  personalLibraryPresentation[kind].slug===slug||kind.toLowerCase()===slug)??null;
}

export type PersonalLibrarySort='recent'|'name-asc'|'name-desc';

/** Shared, non-mutating category query used by all Ingredients/Dishes/Meals pages.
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
