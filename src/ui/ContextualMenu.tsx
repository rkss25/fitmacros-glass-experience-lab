import React from 'react';
import {View,type ViewStyle} from 'react-native';
import {colors,radii} from './tokens';

/** Contextual popup menu structure, independent of grouped page-list anatomy.
 * Individual actions/callbacks stay canonical in the shared feature model.
 */
export function GroupedMenu({children}:{children:React.ReactNode}){
 return <View style={{borderRadius:radii.floating,overflow:'hidden'}}>{children}</View>;
}
export function sharedMenuRowStyle(index:number,minHeight=50):ViewStyle{
 return {minHeight,paddingHorizontal:12,borderTopWidth:index===0?0:1,
  borderTopColor:colors.line,flexDirection:'row',alignItems:'center',gap:11};
}
