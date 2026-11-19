import React from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {taskDockKeyboardPadding,taskDockSafeAreaCompensation} from './taskDockGeometry';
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
 const insets=useSafeAreaInsets();
 return <View pointerEvents="box-none" testID="bottom-task-dock-transition"
  style={{position:'absolute',left:0,right:0,zIndex:1,
   minHeight:controlSizes.confirmation,
   // Transfer the existing resting safe-area clearance from Shell's
   // clipped viewport into the dock itself. The closed-keyboard visual
   // position is unchanged; KAV still owns the active keyboard displacement
   // and the focused 16pt clearance is not double-counted.
   bottom:keyboardFocused?taskDockKeyboardPadding():
    taskDockSafeAreaCompensation(insets.bottom)}}>
  {children}
 </View>;
}
