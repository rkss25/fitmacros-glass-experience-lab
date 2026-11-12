import {useSyncExternalStore} from 'react';
import {AccessibilityInfo} from 'react-native';

/** One accessible motion preference for ordinary RN animation consumers.
 * System-owned SwiftUI/Apple transitions keep their native preference behavior.
 */
let reducedMotion=false;
let subscriber:ReturnType<typeof AccessibilityInfo.addEventListener>|null=null;
let requestId=0;
const listeners=new Set<()=>void>();
const getSnapshot=()=>reducedMotion;
const publish=(next:boolean)=>{
 if(reducedMotion===next)return;
 reducedMotion=next;
 listeners.forEach(notify=>notify());
};
const subscribe=(notify:()=>void)=>{
 listeners.add(notify);
 if(!subscriber){
  subscriber=AccessibilityInfo.addEventListener('reduceMotionChanged',publish);
  const id=++requestId;
  AccessibilityInfo.isReduceMotionEnabled()
   .then(value=>{if(subscriber&&requestId===id)publish(value);})
   .catch(()=>{});
 }
 return ()=>{
  listeners.delete(notify);
  if(!listeners.size){subscriber?.remove();subscriber=null;requestId++;}
 };
};
export function useReducedMotion():boolean{
 return useSyncExternalStore(subscribe,getSnapshot,()=>false);
}
