import React from 'react';
import {View} from 'react-native';

/** Shared Log Food dock mount boundary. NativeTabs is the sole owner of
 * Search-role tab visibility and its native transition. No delayed opacity,
 * requestIdleCallback, onLayout timers or independent JS movement can flash
 * or relocate the dock after first paint. Native device QA remains open.
 */
export function BottomTaskDockTransition({children}:{children:React.ReactNode}){
 return <View pointerEvents="box-none" testID="bottom-task-dock-transition"
  style={{position:'absolute',left:0,right:0,bottom:0}}>
  {children}
 </View>;
}
