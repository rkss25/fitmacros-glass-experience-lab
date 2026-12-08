import type {CatalogAccess} from './catalogAccess';
import type {CatalogFood} from '../domain/catalogReference';
export function createEmbeddedCatalog(data:unknown,historical?:CatalogAccess['historical'],readFoods?:(ids:string[])=>CatalogFood[]):Omit<CatalogAccess,'demoFoods'>&{browseDishes:(query:string)=>CatalogFood[]};
