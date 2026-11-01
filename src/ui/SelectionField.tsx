import type {ReactNode} from 'react';
import {Text,View,type StyleProp,type ViewStyle} from 'react-native';
import {colors,flatCardSurface,spacing,radii} from './tokens';

/** Canonical selection-field ROW for native/fallback pickers.
 * One complete card, one static label, one independently interactive trailing
 * value target. Never put a fixed-width SwiftUI Host around the entire card.
 */
export function SelectionField({label,children,testID,compact=false,variant='filled',style}:{
 label:string;children:ReactNode;testID?:string;compact?:boolean;
 variant?:'filled'|'outline';style?:StyleProp<ViewStyle>;
}){
 return <View testID={testID} style={[{...(variant==='filled'?flatCardSurface:{
  backgroundColor:'transparent',borderWidth:1,borderColor:colors.line}),
  borderRadius:radii.field,minHeight:compact?52:54,paddingHorizontal:spacing.md,
  flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm},style]}>
  <Text numberOfLines={1} style={{fontSize:compact?14:15,fontWeight:'500',
   color:colors.ink,flexShrink:1}}>{label}</Text>
  <View style={{flexShrink:0,alignItems:'flex-end',justifyContent:'center'}}>
   {children}
  </View>
 </View>;
}
