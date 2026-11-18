import React from 'react';
import {View} from 'react-native';

/** Shared Log Food dock mount boundary. NativeTabs is the sole owner of
 * Search-role tab visibility and its native transition. No delayed opacity,
 * requestIdleCallback, onLayout timers or independent JS movement can flash
 * or relocate the dock after first paint. Native device QA remains open.
 */
export function BottomTaskDockTransition({children}:{children:React.ReactNode}){
 return <View testID="bottom-task-dock-transition" style={{width:'100%'}}>
  {children}
 </View>;
}
