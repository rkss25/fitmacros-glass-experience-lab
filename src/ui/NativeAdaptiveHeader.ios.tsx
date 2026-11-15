import {View} from 'react-native';
import {Button,HStack,Host,Image,Menu} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,frame,glassEffect,labelStyle} from '@expo/ui/swift-ui/modifiers';
import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
import {HEADER_ACTION_SIZE,HEADER_ACTION_GAP,headerPillWidth} from './headerMaterialMath';

export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon};
type Props={items:NativeHeaderItem[];menuItems:readonly HeaderMenuAction[];
 onAction:(id:string)=>void;standalone?:boolean;testID?:string};

const HOST_WIDTH=headerPillWidth(4);
const SIZE=HEADER_ACTION_SIZE;
const GAP=HEADER_ACTION_GAP;

/** A single genuine SwiftUI Liquid Glass surface owns the whole action group.
 * Its controls remain real SwiftUI Buttons/Menu, with native press feedback;
 * never draw separate bubbles or stack React Native glass over these controls.
 */
export function NativeAdaptiveHeader({items,menuItems,onAction,standalone=false,testID}:Props){
 const width=headerPillWidth(items.length);
 return <View pointerEvents="box-none" testID={testID??'native-adaptive-header'}
  style={{width:standalone?width:HOST_WIDTH,height:SIZE,alignItems:'flex-end'}}>
  <Host style={{width,height:SIZE}}>
   <HStack spacing={GAP} modifiers={[
    frame({width,height:SIZE}),
    glassEffect({shape:'capsule',glass:{variant:'regular'}})
   ]}>
    {items.map(item=>{
     const symbol=item.id==='back'?'chevron.left':
      item.id==='add'?'plus':
      item.id==='share'?'square.and.arrow.up':
      item.id==='notifications'?'bell':
      item.id==='settings'?'gearshape':
      item.id==='more'?'ellipsis':
      item.id==='edit'?'square.and.pencil':
      item.id==='configure'?'slider.horizontal.3':
      item.id==='create'?'plus':'ellipsis';
     const modifiers=[buttonStyle('plain'),frame({width:SIZE,height:SIZE}),
      accessibilityLabel(item.label),labelStyle('iconOnly')];
     return item.id==='more'||item.id==='create'?
      <Menu key={item.id} label={<Image systemName={symbol}/>} modifiers={modifiers}>
       {menuItems.map((action,i)=><Button key={action.label+i}
        label={action.label} systemImage={action.systemImage}
        role={action.destructive?'destructive':undefined} onPress={action.onPress}/>)}
      </Menu>:
      <Button key={item.id} label={item.label} systemImage={symbol}
       onPress={()=>onAction(item.id)} modifiers={modifiers}/>;
    })}
   </HStack>
  </Host>
 </View>;
}

/** Native secondary-page text action without an RN press overlay. */
export function NativeHeaderTextAction({label,onPress,testID}:{label:string;onPress:()=>void;testID?:string}){
 return <View testID={testID} style={{minWidth:SIZE,height:SIZE,justifyContent:'center'}}>
  <Host matchContents><Button label={label} onPress={onPress} modifiers={[buttonStyle('borderless'),frame({minHeight:SIZE})]}/></Host>
 </View>;
}
