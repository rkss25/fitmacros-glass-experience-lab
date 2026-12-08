import {useSyncExternalStore} from 'react';
import {Keyboard,Platform,type KeyboardEvent} from 'react-native';

/** SwiftUI moves the viewport; the shared dock targets its FINAL local
 * geometry at WillShow/WillHide, in the same native animation transaction.
 * DidShow/DidHide settle lifecycle only: they must not reposition the dock. */
export type QuickSearchKeyboardPhase='hidden'|'showing'|'shown'|'hiding';
let phase:QuickSearchKeyboardPhase='hidden';
let subscriptions:ReturnType<typeof Keyboard.addListener>[]=[];
const listeners=new Set<()=>void>();
const snapshot=()=>phase;
function publish(next:QuickSearchKeyboardPhase,event?:KeyboardEvent){
 if(phase===next)return;
 // Native keyboard duration/curve, never a guessed height or second travel.
 // Only Will events schedule the animation, once for all consumers.
 if(event)Keyboard.scheduleLayoutAnimation(event);
 phase=next;
 listeners.forEach(notify=>notify());
}
function subscribe(notify:()=>void){
 listeners.add(notify);
 if(!subscriptions.length){
  phase=Keyboard.isVisible()?'shown':'hidden';
  subscriptions=[
   ...(Platform.OS==='ios'?[
    Keyboard.addListener('keyboardWillShow',event=>{
     if(phase!=='shown'&&phase!=='showing')publish('showing',event);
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
