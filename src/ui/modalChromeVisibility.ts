import {useSyncExternalStore} from 'react';

/** Fixed sheets cover the header geometrically; never conceal, unmount or
 * disable the underlying top navigation as a simulated dismissal technique.
 */
/** Native tab visibility is an independent lifecycle owner. Never cover the
 * live UIKit bar with an opaque view to simulate a missing tab bar. */
const bottomTasks=new Set<symbol>();
const taskSubscribers=new Set<()=>void>();
export function setBottomTaskTabHidden(token:symbol,hidden:boolean){
 const before=bottomTasks.size>0;
 if(hidden)bottomTasks.add(token);else bottomTasks.delete(token);
 if(before!==(bottomTasks.size>0))taskSubscribers.forEach(listener=>listener());
}
export function useBottomTaskTabHidden(){
 return useSyncExternalStore(listener=>{
  taskSubscribers.add(listener);
  return ()=>{taskSubscribers.delete(listener);};
 },()=>bottomTasks.size>0,()=>false);
}

/** Resolve the native tab chrome in the SAME render that selects the task
 * route. The press store is only an early signal; the route remains the
 * authoritative state once Log Food is selected. This avoids an extra
 * post-navigation render/effect before NativeTabs receives hidden=true.
 */
export function bottomTaskTabChromeHidden(pathname:string,entryRequested:boolean):boolean{
 return pathname==='/log'||entryRequested;
}
