import React from 'react';
import {View} from 'react-native';
import {taskDockKeyboardPadding,taskDockSafeAreaCompensation} from './taskDockGeometry';
import {controlSizes} from './tokens';

/** One transparent floating dock anchored to the *flexible inner viewport*
 * of the native fixed sheet. SwiftUI owns keyboard safe-area resizing on
 * iOS; the inner viewport follows that layout without a second RN offset.
 *
 * Do not place another absolute View inside this wrapper, attach a backing
 * surface, move the keyboard gap to KeyboardAvoidingView padding, or reserve
 * a non-scrolling footer. The presenting sheet owns safe-area geometry.
 */
export function BottomTaskDockTransition({children,keyboardFocused=false,rootBottomInset}:{
 children:React.ReactNode;keyboardFocused?:boolean;rootBottomInset:number;
}){
 return <View pointerEvents="box-none" testID="bottom-task-dock-transition"
  style={{position:'absolute',left:0,right:0,zIndex:1,
   minHeight:controlSizes.confirmation,
   // Root SafeAreaProvider reports the physical home-indicator inset. Do
   // not read this from the NativeTabs scene: its tab-inclusive inset may
   // change while the Search-role tab bar disappears during navigation.
   // The native sheet owns displacement; this dock owns only the 16pt gap.
   bottom:keyboardFocused?taskDockKeyboardPadding():
    taskDockSafeAreaCompensation(rootBottomInset)}}>
  {children}
 </View>;
}
