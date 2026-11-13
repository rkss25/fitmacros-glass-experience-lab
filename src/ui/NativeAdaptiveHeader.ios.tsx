import {View} from 'react-native';
import {Button,HStack,Host,Menu,RNHostView} from '@expo/ui/swift-ui';
import {accessibilityLabel,animation,Animation,buttonStyle,frame,glassEffect,menuIndicator,menuStyle} from '@expo/ui/swift-ui/modifiers';
import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
import {HeaderActionGlyph} from './HeaderActionGlyph';
import {HEADER_ACTION_SIZE,HEADER_ACTION_GAP,headerPillWidth} from './headerMaterialMath';

export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon};
type Props={items:NativeHeaderItem[];menuItems:readonly HeaderMenuAction[];
 onAction:(id:string)=>void};

const HOST_WIDTH=headerPillWidth(4);
const SIZE=HEADER_ACTION_SIZE;
const GAP=HEADER_ACTION_GAP;

/** One interactive glass capsule around plain native action targets.
 * The transparent right-anchored wrapper reserves maximum layout width,
 * while the SwiftUI Host matches only the visible one-to-four-action capsule.
 * Native SwiftUI owns its spring; no individual glass buttons or JS timers.
 */
export function NativeAdaptiveHeader({items,menuItems,onAction}:Props){
 // Keep a stable right-aligned layout reservation but give the genuine
 // SwiftUI Host only the actual capsule width. A one-action header must not
 // have an invisible 209pt native hit surface over the centered title.
 const capsuleWidth=headerPillWidth(items.length);
 return <View pointerEvents="box-none" testID="native-adaptive-header"
  style={{width:HOST_WIDTH,height:SIZE,alignItems:'flex-end'}}>
  <Host style={{width:capsuleWidth,height:SIZE}}>
   <HStack spacing={GAP} modifiers={[
     frame({width:capsuleWidth,height:SIZE}),
     glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}}),
     animation(Animation.spring({duration:0.42}),items.length)
    ]}>
     {items.map(item=>{
      const Icon=item.Icon;
      const modifiers=[buttonStyle('plain'),frame({width:SIZE,height:SIZE}),accessibilityLabel(item.label)];
      const glyph=<RNHostView matchContents>
       <HeaderActionGlyph Icon={Icon}/>
      </RNHostView>;
      return item.id==='more'||item.id==='create'?
       <Menu key={item.id} label={glyph}
        modifiers={[...modifiers,menuStyle('button'),menuIndicator('hidden')]}>
        {menuItems.map((action,i)=>
         <Button key={action.label+i} label={action.label}
          systemImage={action.systemImage}
          role={action.destructive?'destructive':undefined}
          onPress={action.onPress}/>
        )}
       </Menu>:
       <Button key={item.id} onPress={()=>onAction(item.id)} modifiers={modifiers}>{glyph}</Button>;
     })}
   </HStack>
  </Host>
 </View>;
}
