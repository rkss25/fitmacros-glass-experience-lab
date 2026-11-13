import {View} from 'react-native';
import type {LucideIcon} from 'lucide-react-native';
import {HEADER_ACTION_ICON_SIZE,HEADER_ACTION_ICON_STROKE} from './headerMaterialMath';
import {colors} from './tokens';

/** One optical glyph renderer for native main-header, fallback main-header,
 * and secondary Back/Create buttons. The presentation remains OS-specific.
 */
export function HeaderActionGlyph({Icon,color=colors.ink}:{
 Icon:LucideIcon;color?:string;
}){
 return <View pointerEvents="none" accessible={false}
  accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={{width:23,height:23,alignItems:'center',justifyContent:'center'}}>
  <Icon color={color} size={HEADER_ACTION_ICON_SIZE} strokeWidth={HEADER_ACTION_ICON_STROKE}/>
 </View>;
}
