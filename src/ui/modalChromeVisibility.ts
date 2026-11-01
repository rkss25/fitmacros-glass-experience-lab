import {useSyncExternalStore} from 'react';

/** Tracks PRESENTED FixedModal surfaces only. Keep the main-screen title and
 * persistent action pill mounted, but visually conceal them behind a FixedModal.
 * Release only after native dismissal, so no header flash occurs on exit.
 */
const active=new Set<symbol>();
const subscribers=new Set<()=>void>();
function notify(){subscribers.forEach(listener=>listener());}
export function setFixedModalHeaderHidden(token:symbol,hidden:boolean){
 const before=active.size>0;
 if(hidden)active.add(token);else active.delete(token);
 if(before!==(active.size>0))notify();
}
function subscribe(listener:()=>void){subscribers.add(listener);return ()=>{subscribers.delete(listener);};}
function snapshot(){return active.size>0;}
export function useFixedModalHeaderHidden(){
 return useSyncExternalStore(subscribe,snapshot,()=>false);
}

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
