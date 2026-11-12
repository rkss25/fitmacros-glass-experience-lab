import {AppState,Platform} from 'react-native';

/** One interruption observer for *all* ordinary RN controls.
 * The OS owns native SwiftUI glass gestures. Ordinary React Native press hooks
 * register recovery callbacks here so many rows do not each install
 * AppState / window blur / visibility listeners.
 */
type Recovery=()=>void;
const recoveries=new Set<Recovery>();
let appSubscription:ReturnType<typeof AppState.addEventListener>|null=null;
let webAttached=false;
const recoverAll=()=>{for(const recover of Array.from(recoveries))recover();};
const onBlur=()=>recoverAll();
const onVisibility=()=>{
 if(typeof document!=='undefined'&&document.visibilityState==='hidden')recoverAll();
};
function attach(){
 if(Platform.OS==='web'){
  if(webAttached||typeof window==='undefined'||typeof document==='undefined')return;
  window.addEventListener('blur',onBlur);
  document.addEventListener('visibilitychange',onVisibility);
  webAttached=true;
 }else if(!appSubscription){
  appSubscription=AppState.addEventListener('change',state=>{
   if(state!=='active')recoverAll();
  });
 }
}
function detach(){
 if(appSubscription){appSubscription.remove();appSubscription=null;}
 if(webAttached&&typeof window!=='undefined'&&typeof document!=='undefined'){
  window.removeEventListener('blur',onBlur);
  document.removeEventListener('visibilitychange',onVisibility);
  webAttached=false;
 }
}
/** Recovery is scoped to a mounted control, not a global action queue.
 * Intentionally does not cancel on route changes: the control owns its own
 * mount/cleanup and deliberate rapid taps must not be dropped.
 */
export function subscribeInteractionRecovery(recover:Recovery):()=>void{
 recoveries.add(recover);
 attach();
 return ()=>{
  recoveries.delete(recover);
  if(recoveries.size===0)detach();
 };
}
