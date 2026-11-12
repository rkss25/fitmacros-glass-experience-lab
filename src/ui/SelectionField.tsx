import type {ReactNode} from 'react';
import {Text,View,type StyleProp,type ViewStyle} from 'react-native';
import {colors,flatCardSurface,spacing,radii,controlSizes,textRoles} from './tokens';

/** Canonical selection-field ROW for native/fallback pickers.
 * One complete card, one static label, one independently interactive trailing
 * value target. Compact remains a compatible prop but no longer creates
 * a second arbitrary height/typography variant.
 */
export function SelectionField({label,children,testID,variant='filled',style}:{
 label:string;children:ReactNode;testID?:string;compact?:boolean;
 variant?:'filled'|'outline';style?:StyleProp<ViewStyle>;
}){
 return <View testID={testID} style={[{...(variant==='filled'?flatCardSurface:{
  backgroundColor:'transparent',borderWidth:1,borderColor:colors.line}),
  borderRadius:radii.field,minHeight:controlSizes.field,paddingHorizontal:spacing.md,
  flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm},style]}>
  <Text numberOfLines={1} style={{...textRoles.fieldLabel,
   color:colors.ink,flexShrink:1}}>{label}</Text>
  <View style={{flexShrink:0,alignItems:'flex-end',justifyContent:'center'}}>
   {children}
  </View>
 </View>;
}
