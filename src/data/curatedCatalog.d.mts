import type {CatalogAccess} from './catalogAccess';
export function createCuratedCatalog(query:(sql:string,params:(string|number|null)[])=>Record<string,unknown>[],nutrientKeys:readonly string[]):Omit<CatalogAccess,'demoFoods'>;
