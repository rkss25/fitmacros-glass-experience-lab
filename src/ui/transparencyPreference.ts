import {useSyncExternalStore} from 'react';
import {AccessibilityInfo,Platform} from 'react-native';

/** One native Reduce Transparency observer for all shared RN material callers.
 * Lazy lifecycle matches the native OS preference without installing one
 * independent AccessibilityInfo listener per icon, capsule or modal row.
 */
let reducedTransparency=false;
let nativeSubscription:ReturnType<typeof AccessibilityInfo.addEventListener>|null=null;
let request=0;
const listeners=new Set<()=>void>();
const getSnapshot=()=>reducedTransparency;
const notify=(value:boolean)=>{
 if(value===reducedTransparency)return;
 reducedTransparency=value;
 listeners.forEach(callback=>callback());
};
const subscribe=(callback:()=>void)=>{
 listeners.add(callback);
 if(Platform.OS==='ios'&&!nativeSubscription){
  nativeSubscription=AccessibilityInfo.addEventListener('reduceTransparencyChanged',notify);
  const id=++request;
  AccessibilityInfo.isReduceTransparencyEnabled()
   .then(value=>{if(nativeSubscription&&request===id)notify(value);})
   .catch(()=>{});
 }
 return ()=>{
  listeners.delete(callback);
  if(!listeners.size){
   nativeSubscription?.remove();nativeSubscription=null;request++;
  }
 };
};
export function useReduceTransparency():boolean{
 return useSyncExternalStore(subscribe,getSnapshot,()=>false);
}
