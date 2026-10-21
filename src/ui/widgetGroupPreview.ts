// Canonical compact summary for collapsed widget groups.
export function widgetGroupPreview<T extends string>(items:readonly T[],active:readonly T[]){
 const activeSet=new Set(active);
 const selected=items.filter(item=>activeSet.has(item));
 const remaining=items.filter(item=>!activeSet.has(item));
 const ordered=[...selected,...remaining];
 return {activeCount:selected.length,totalCount:items.length,names:ordered.slice(0,3),overflow:ordered.length>3};
}
