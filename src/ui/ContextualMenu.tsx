import React from 'react';
import {View,type ViewStyle} from 'react-native';
import {radii} from './tokens';

/** Contextual popup menu structure, independent of grouped page-list anatomy.
 * Individual actions/callbacks stay canonical in the shared feature model.
 */
/** Context distinguishes native-like popup feedback from grouped page-list feedback. */
export const ContextualMenuSurface=React.createContext(false);
export function GroupedMenu({children}:{children:React.ReactNode}){
 return <ContextualMenuSurface.Provider value={true}>
  <View style={{borderRadius:radii.floating,overflow:'hidden'}}>{children}</View>
 </ContextualMenuSurface.Provider>;
}
/** A native Menu has uninterrupted action rows; only an actual Section
 * introduces a separator. Never borrow grouped-page list dividers. */
/** Keep the anchored popup hit geometry equal to its rendered rows. */
export function sharedMenuEstimatedHeight(count:number,rowHeight=50):number{
 return Math.max(0,count)*rowHeight+2*radii.floatingInset;
}
export function sharedMenuRowStyle(_index:number,minHeight=50):ViewStyle{
 return {minHeight,paddingHorizontal:14,flexDirection:'row',
  alignItems:'center',gap:12};
}
