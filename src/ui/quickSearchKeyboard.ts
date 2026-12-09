import {useSyncExternalStore} from 'react';
import {Keyboard,Platform,type KeyboardEvent} from 'react-native';

/** SwiftUI owns keyboard travel and the existing opening/active layout.
 * Only WillHide needs a coordinated local inset change to avoid the
 * user-confirmed bottom overshoot. Do not schedule a global RN layout
 * animation during opening: it can animate unrelated active geometry.
 * DidShow/DidHide settle lifecycle only, never a second inset update. */
export type QuickSearchKeyboardPhase='hidden'|'showing'|'shown'|'hiding';
let phase:QuickSearchKeyboardPhase='hidden';
let subscriptions:ReturnType<typeof Keyboard.addListener>[]=[];
const listeners=new Set<()=>void>();
const snapshot=()=>phase;
function publish(next:QuickSearchKeyboardPhase,event?:KeyboardEvent){
 if(phase===next)return;
 // Synchronize only the dismissal correction with the native event.
 // Opening must preserve the original immediate active layout and the
 // native viewport's existing animation, without a global layout animation.
 if(next==='hiding'&&event)Keyboard.scheduleLayoutAnimation(event);
 phase=next;
 listeners.forEach(notify=>notify());
}
function subscribe(notify:()=>void){
 listeners.add(notify);
 if(!subscriptions.length){
  phase=Keyboard.isVisible()?'shown':'hidden';
  subscriptions=[
   ...(Platform.OS==='ios'?[
    Keyboard.addListener('keyboardWillShow',()=>{
     if(phase!=='shown'&&phase!=='showing')publish('showing');
    }),
    Keyboard.addListener('keyboardWillHide',event=>{
     if(phase!=='hidden'&&phase!=='hiding')publish('hiding',event);
    })
   ]:[]),
   Keyboard.addListener('keyboardDidShow',()=>{
    if(phase==='hiding')return;
    publish('shown');
   }),
   Keyboard.addListener('keyboardDidHide',()=>{
    if(phase==='showing')return;
    publish('hidden');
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
export function useQuickSearchKeyboardPhase(){
 return useSyncExternalStore(subscribe,snapshot,()=>'hidden' as const);
}
