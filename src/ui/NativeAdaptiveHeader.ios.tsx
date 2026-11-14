import {View} from 'react-native';
import {Button,HStack,Host,Image,Menu} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,frame,labelStyle} from '@expo/ui/swift-ui/modifiers';
import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
import {HEADER_ACTION_SIZE,HEADER_ACTION_GAP,headerPillWidth} from './headerMaterialMath';

export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon};
type Props={items:NativeHeaderItem[];menuItems:readonly HeaderMenuAction[];
 onAction:(id:string)=>void};

const HOST_WIDTH=headerPillWidth(4);
const SIZE=HEADER_ACTION_SIZE;
const GAP=HEADER_ACTION_GAP;

/** Apple-standard individual SwiftUI buttons and Menu.
 * The former app-drawn glass HStack, explicit capsule and spring have been
 * retired. Native button materials, menu interaction and pressed feedback
 * are no longer controlled by a shared React Native/glass animation.
 * The fixed right-side reservation remains a layout bridge only.
 */
export function NativeAdaptiveHeader({items,menuItems,onAction}:Props){
 const width=headerPillWidth(items.length);
 return <View pointerEvents="box-none" testID="native-adaptive-header"
  style={{width:HOST_WIDTH,height:SIZE,alignItems:'flex-end'}}>
  <Host style={{width,height:SIZE}}>
   <HStack spacing={GAP} modifiers={[frame({width,height:SIZE})]}>
    {items.map(item=>{
     const systemImage=item.id==='share'?'square.and.arrow.up':
      item.id==='notifications'?'bell':
      item.id==='settings'?'gearshape':
      item.id==='more'?'ellipsis':
      item.id==='edit'?'square.and.pencil':
      item.id==='configure'?'slider.horizontal.3':
      item.id==='create'?'plus':'ellipsis';
     const controls=[buttonStyle('glass'),frame({width:SIZE,height:SIZE}),
      accessibilityLabel(item.label)];
     return item.id==='more'||item.id==='create'?
      <Menu key={item.id} label={<Image systemName={systemImage}/>} modifiers={controls}>
       {menuItems.map((action,i)=><Button key={action.label+i}
        label={action.label} systemImage={action.systemImage}
        role={action.destructive?'destructive':undefined}
        onPress={action.onPress}/>)}
      </Menu>:
      <Button key={item.id} label={item.label} systemImage={systemImage}
       onPress={()=>onAction(item.id)}
       modifiers={[...controls,labelStyle('iconOnly')]}/>;
    })}
   </HStack>
  </Host>
 </View>;
}
