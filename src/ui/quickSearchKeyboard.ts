import {useSyncExternalStore} from 'react';
import {Keyboard,Platform} from 'react-native';

/** One process-wide observation of native keyboard presentation. SwiftUI owns
 * viewport motion; this store supplies only the shared clearance state.
 * In particular, blur / keyboardWillHide must NOT select the resting gap:
 * the native keyboard still occupies the viewport until keyboardDidHide. */
let presented=false;
let transition:'settled'|'showing'|'hiding'='settled';
let subscriptions:ReturnType<typeof Keyboard.addListener>[]=[];
const listeners=new Set<()=>void>();
const snapshot=()=>presented;
function publish(next:boolean){
 if(presented===next)return;
 presented=next;
 listeners.forEach(notify=>notify());
}
function subscribe(notify:()=>void){
 listeners.add(notify);
 if(!subscriptions.length){
  presented=Keyboard.isVisible();transition='settled';
  subscriptions=[
   ...(Platform.OS==='ios'?[
    Keyboard.addListener('keyboardWillShow',()=>{transition='showing';publish(true);}),
    Keyboard.addListener('keyboardWillHide',()=>{transition='hiding';})
   ]:[]),
   Keyboard.addListener('keyboardDidShow',()=>{
    if(transition==='hiding')return;
    transition='settled';publish(true);
   }),
   Keyboard.addListener('keyboardDidHide',()=>{
    // A superseding willShow means the keyboard is already returning.
    if(transition==='showing')return;
    transition='settled';publish(false);
   })
  ];
 }
 return ()=>{
  listeners.delete(notify);
  if(!listeners.size){
   subscriptions.forEach(subscription=>subscription.remove());subscriptions=[];
  }
 };
}
export function useQuickSearchKeyboardPresented(){
 return useSyncExternalStore(subscribe,snapshot,()=>false);
}
