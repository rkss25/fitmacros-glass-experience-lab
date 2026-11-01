import {MenuView} from '@expo/ui/community/menu';
import {View} from 'react-native';
import {Ellipsis,SquarePen} from 'lucide-react-native';
import {colors} from './tokens';
import type {HeaderMenuAction} from './Shell';

/** SDK58 SwiftUI-backed menu inside the unchanged three-action iOS glass capsule.
 * The system owns the contextual presentation; no second glass surface or JS motion.
 */
export function NativeHeaderMenu({items,trigger='more'}:{items:HeaderMenuAction[];trigger?:'more'|'create'}){
 return <MenuView
  actions={items.map((item,index)=>({
   id:String(index),title:item.label,
   ...(item.systemImage?{image:item.systemImage}:{}),
   ...(item.destructive?{attributes:{destructive:true}}:{})
  }))}
  onPressAction={event=>{
   const index=Number(event.nativeEvent.event);
   if(Number.isInteger(index)&&index>=0&&index<items.length)
    items[index]?.onPress();
  }}>
  <View testID="native-header-context-menu-trigger" accessibilityRole="button"
   accessibilityLabel={trigger==='create'?'Create in Library':'More actions'} style={{width:44,height:44,
    alignItems:'center',justifyContent:'center'}}>
   {trigger==='create'?<SquarePen color={colors.ink} size={21} strokeWidth={2.35}/>:
    <Ellipsis color={colors.ink} size={21} strokeWidth={2.35}/>}
  </View>
 </MenuView>;
}
