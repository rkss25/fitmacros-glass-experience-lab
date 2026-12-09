import type {CatalogAccess} from './catalogAccess';
import type {CatalogFood} from '../domain/catalogReference';
import type {SearchIndex} from '../domain/searchResults.mjs';
export function createEmbeddedCatalog(data:unknown,historical?:CatalogAccess['historical'],readFoods?:(ids:string[])=>CatalogFood[]):Omit<CatalogAccess,'demoFoods'>&{searchIndex:SearchIndex;browseDishes:(query:string)=>CatalogFood[]};
