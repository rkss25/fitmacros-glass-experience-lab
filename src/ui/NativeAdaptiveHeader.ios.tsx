import {View} from 'react-native';
import {Button,HStack,Host,Menu,RNHostView,Text as SwiftText} from '@expo/ui/swift-ui';
import {accessibilityLabel,animation,Animation,buttonStyle,frame,glassEffect,menuIndicator,menuStyle} from '@expo/ui/swift-ui/modifiers';
import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
import {colors} from './tokens';

export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon};
type Props={items:NativeHeaderItem[];menuItems:readonly HeaderMenuAction[];
 onAction:(id:string)=>void};

const HOST_WIDTH=209;
const SIZE=44;
const GAP=7;

/** One interactive glass capsule around plain native action targets.
 * A persistent right-anchored Host gives the inner capsule a common surface
 * across the 44pt circle and 209pt four-action states. Native SwiftUI owns
 * its spring; there are no individual glass buttons or JS icon timers.
 */
export function NativeAdaptiveHeader({items,menuItems,onAction}:Props){
 // Exact one-to-four action geometry is shared with the fallback header.
 const capsuleWidth=items.length===1?SIZE:items.length*SIZE+(items.length-1)*GAP+12;
 return <View pointerEvents="box-none" testID="native-adaptive-header" style={{width:HOST_WIDTH,height:SIZE}}>
  <Host style={{width:HOST_WIDTH,height:SIZE}}>
   <HStack spacing={0} modifiers={[frame({width:HOST_WIDTH,height:SIZE,alignment:'trailing'})]}>
    <HStack spacing={GAP} modifiers={[
     frame({width:capsuleWidth,height:SIZE}),
     glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}}),
     animation(Animation.spring({duration:0.42}),items.length)
    ]}>
     {items.map(item=>{
      const Icon=item.Icon;
      const modifiers=[buttonStyle('plain'),frame({width:SIZE,height:SIZE}),accessibilityLabel(item.label)];
      const glyph=<RNHostView matchContents>
       <View pointerEvents="none" accessible={false} accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{width:23,height:23,alignItems:'center',justifyContent:'center'}}>
        <Icon color={colors.ink} size={21} strokeWidth={2.35}/>
       </View>
      </RNHostView>;
      return item.id==='more'||item.id==='create'?
       <Menu key={item.id} label={glyph}
        modifiers={[...modifiers,menuStyle('button'),menuIndicator('hidden')]}>
        {menuItems.map((action,i)=>{
         // Native Menu/SwiftUI Button owns the interaction. Custom action
         // labels reuse the exact Lucide glyph supplied by the shared menu
         // definition, rather than swapping in an unrelated SF Symbol.
         const ActionIcon=action.Icon;
         return ActionIcon?
          <Button key={action.label+i}
           role={action.destructive?'destructive':undefined}
           onPress={action.onPress} modifiers={[accessibilityLabel(action.label)]}>
           <HStack spacing={10}>
            <RNHostView matchContents>
             <View pointerEvents="none" accessible={false}
              accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
              style={{width:21,height:21,justifyContent:'center',alignItems:'center'}}>
              <ActionIcon size={18} color={action.destructive?colors.danger:colors.ink}/>
             </View>
            </RNHostView>
            <SwiftText>{action.label}</SwiftText>
           </HStack>
          </Button>:
          <Button key={action.label+i} label={action.label}
           systemImage={action.systemImage}
           role={action.destructive?'destructive':undefined}
           onPress={action.onPress}/>;
        })}
       </Menu>:
       <Button key={item.id} onPress={()=>onAction(item.id)} modifiers={modifiers}>{glyph}</Button>;
     })}
    </HStack>
   </HStack>
  </Host>
 </View>;
}
