export type DiscoveryHit={id:string;kind:'food'|'recipe'|'meal';scope:'base'|'supplement';name:string;detail:string;resultQualifier:string;preparation?:string|null;matchReason:string;group?:string};
export function discoveryKey(value:unknown):string;
export function scoreDiscovery(row:Record<string,unknown>,input:string,prefix?:boolean):any;
export function orderedDiscovery(rows:readonly Record<string,unknown>[],input:string,prefix?:boolean):any[];
export function createDiscoverySearch(query:(sql:string,params:(string|number|null)[])=>Record<string,unknown>[]):(input:string,options?:{kind?:'food'|'recipe'|'meal'|null;limit?:number;offset?:number;scope?:'all'|'base'|'supplement'})=>DiscoveryHit[];

export function createDiscoverySearchFromIndex(rowsFor:(words:string[],prefix:boolean,kind:string|null,scope:string)=>Record<string,unknown>[],lookupSuggestions:(keys:string[])=>string[]):ReturnType<typeof createDiscoverySearch>;
