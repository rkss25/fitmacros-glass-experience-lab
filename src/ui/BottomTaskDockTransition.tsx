import React from 'react';
import {View} from 'react-native';
import {taskDockKeyboardPadding} from './taskDockGeometry';
import {controlSizes} from './tokens';

/** One transparent floating dock anchored to the *flexible inner viewport*
 * of KeyboardAvoidingView, not to its outer padding box. The inner viewport
 * resizes above the iOS keyboard; this dock follows automatically.
 *
 * Do not place another absolute View inside this wrapper, attach a backing
 * surface, move the keyboard gap to KeyboardAvoidingView padding, or reserve
 * a non-scrolling footer. NativeTabs owns tab transition effects.
 */
export function BottomTaskDockTransition({children,keyboardFocused=false}:{
 children:React.ReactNode;keyboardFocused?:boolean;
}){
 return <View pointerEvents="box-none" testID="bottom-task-dock-transition"
  style={{position:'absolute',left:0,right:0,zIndex:1,
   minHeight:controlSizes.confirmation,
   bottom:keyboardFocused?taskDockKeyboardPadding():0}}>
  {children}
 </View>;
}
