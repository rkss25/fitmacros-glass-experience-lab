import React,{useId} from 'react';
import {View} from 'react-native';
import {Button,GlassEffectContainer,HStack,Host,Menu,Namespace,RNHostView} from '@expo/ui/swift-ui';
import {
 accessibilityLabel,animation,Animation,buttonBorderShape,buttonStyle,frame,glassEffectId
} from '@expo/ui/swift-ui/modifiers';
import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
import {colors} from './tokens';

export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon};
type Props={items:NativeHeaderItem[];menuItems:readonly HeaderMenuAction[];
 onAction:(id:string)=>void};

const HOST_WIDTH=209;
const SIZE=44;

/** One SwiftUI Host, not a stretched RN GlassView. The glass buttons and their
 * merging/press response are owned by SwiftUI GlassEffectContainer. A shared
 * trailing identity helps iOS hand the rightmost glass control between routes.
 * No JS animation, press scaling, timers or manual icon staging.
 */
export function NativeAdaptiveHeader({items,menuItems,onAction}:Props){
 const namespace=useId();
 const signature=items.map(item=>item.id).join('|');
 return <View testID="native-adaptive-header" style={{width:HOST_WIDTH,height:SIZE}}>
  <Host style={{width:HOST_WIDTH,height:SIZE}}>
   <Namespace id={namespace}>
    <GlassEffectContainer spacing={12} modifiers={[
     animation(Animation.spring({duration:0.42}),signature)
    ]}>
     <HStack spacing={7} modifiers={[frame({width:HOST_WIDTH,height:SIZE,alignment:'trailing'})]}>
      {items.map((item,index)=>{
       const Icon=item.Icon;
       const glassId=index===items.length-1?'header-trailing':item.id;
       const modifiers=[
        buttonStyle('glass'),buttonBorderShape('circle'),
        frame({width:SIZE,height:SIZE}),
        glassEffectId(glassId,namespace),
        accessibilityLabel(item.label)
       ];
       const glyph=<RNHostView matchContents>
        <View pointerEvents="none" accessible={false} accessibilityElementsHidden
         importantForAccessibility="no-hide-descendants"
         style={{width:23,height:23,alignItems:'center',justifyContent:'center'}}>
         <Icon color={colors.ink} size={21} strokeWidth={2.35}/>
        </View>
       </RNHostView>;
       return item.id==='more'||item.id==='create'?
        <Menu key={item.id} label={glyph} modifiers={modifiers}>
         {menuItems.map((action,i)=><Button key={action.label+i}
          label={action.label} systemImage={action.systemImage}
          role={action.destructive?'destructive':undefined}
          onPress={action.onPress}/>)}
        </Menu>:
        <Button key={item.id} onPress={()=>onAction(item.id)}
         modifiers={modifiers}>{glyph}</Button>;
      })}
     </HStack>
    </GlassEffectContainer>
   </Namespace>
  </Host>
 </View>;
}
