import React from 'react';
import {View} from 'react-native';
import {spacing} from './tokens';

/** Shared Log Food dock mount boundary. NativeTabs is the sole owner of
 * Search-role tab visibility and its native transition. No delayed opacity,
 * requestIdleCallback, onLayout timers or independent JS movement can flash
 * or relocate the dock after first paint. Native device QA remains open.
 */
export function BottomTaskDockTransition({children}:{children:React.ReactNode}){
 // Explicitly match the main app content gutter. Absolute children do
 // not reliably inherit KeyboardAvoidingView padding on all iOS layouts.
 return <View pointerEvents="box-none" testID="bottom-task-dock-transition"
  style={{position:'absolute',left:spacing.screen,right:spacing.screen,bottom:0}}>
  {children}
 </View>;
}
