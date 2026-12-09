// Pure helpers for finite reel and shareable listing state.
export function snapTargets(offsets,maximum){const max=Math.max(0,Number(maximum)||0);const first=offsets[0]??0;return [...new Set([0,...offsets.map(x=>Math.round(Math.min(max,Math.max(0,x-first)))),Math.round(max)])].sort((a,b)=>a-b);}
export function nearestTarget(targets,value){return targets.reduce((best,target,i)=>Math.abs(target-value)<Math.abs(targets[best]-value)?i:best,0);}
export function listingState(search,categories=[]){const params=new URLSearchParams(search);const q=params.get('q')??'';const raw=params.get('category')??'';return {q,category:categories.includes(raw)?raw:''};}
export function listingUrl(path,{q='',category=''}){const p=new URLSearchParams();if(q.trim())p.set('q',q);if(category)p.set('category',category);return path+(p.size?'?'+p.toString():'');}
