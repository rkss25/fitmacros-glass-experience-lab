import React from 'react';
import {View} from 'react-native';
import {taskDockBottomClearance,taskDockExtraSideInset} from './taskDockGeometry';
import {controlSizes} from './tokens';

/** Shared transparent search dock. The native SwiftUI viewport owns keyboard
 * displacement; this owner supplies only the same horizontal expansion and
 * bottom clearance for both surfaces. The fixed sheet overlays its scrolling
 * body; the native secondary-page VStack reserves an intrinsic footer instead.
 * Native keyboard Will events coordinate the target inset update; neither
 * role adds glass, clipping, keyboard-height math or animation timers.
 */
export function BottomTaskDockTransition({children,keyboardPresented=false,active=keyboardPresented,rootBottomInset,placement='overlay'}:{
 children:React.ReactNode;keyboardPresented?:boolean;active?:boolean;rootBottomInset:number;
 placement?:'overlay'|'inline';
}){
 const clearance=taskDockBottomClearance(rootBottomInset,keyboardPresented,active);
 return <View pointerEvents="box-none" testID="bottom-task-dock-transition"
  style={[{minHeight:controlSizes.confirmation},
   placement==='inline'?{paddingBottom:clearance}:{position:'absolute',left:0,right:0,zIndex:1,bottom:clearance}]}>
  {/* Restore the pre-consolidation width wrapper; preserve shared geometry. */}
  <View pointerEvents="box-none" style={{paddingHorizontal:taskDockExtraSideInset(active)}}>{children}</View>
 </View>;
}
