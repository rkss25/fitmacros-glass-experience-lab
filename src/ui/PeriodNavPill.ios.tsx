import React from 'react';
import {View,useWindowDimensions} from 'react-native';
import {Button,HStack,Host,Image,Text as SwiftText} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,disabled as nativeDisabled,font,frame,glassEffect,foregroundColor,lineLimit} from '@expo/ui/swift-ui/modifiers';
import {useAppearance} from './appearance';
import {colors,spacing} from './tokens';

/** Native Liquid Glass period navigation shared by metric details and Goal
 * weekly details. The system controls its button press behavior; no faux
 * matte fill, scale animation or custom SwiftUI bridge per consumer.
 */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;testID?:string;previousLabel?:string;nextLabel?:string;
}){
 useAppearance();
 const {width}=useWindowDimensions();
 const capsuleWidth=Math.min(350,Math.max(240,width-2*spacing.screen));
 const arrow=(direction:'left'|'right',actionLabel:string,action:()=>void,disabled=false)=><Button
  onPress={action} modifiers={[
   buttonStyle('plain'),frame({width:44,height:44}),accessibilityLabel(actionLabel),
   ...(disabled?[nativeDisabled(true)]:[])
  ]}>
  <Image systemName={direction==='left'?'chevron.left':'chevron.right'} size={17}
   color={disabled?colors.muted:colors.ink}/>
 </Button>;
 return <View testID={testID} style={{alignSelf:'center',width:capsuleWidth,height:44}}>
  <Host style={{width:capsuleWidth,height:44}}>
   <HStack spacing={0} modifiers={[
    frame({width:capsuleWidth,height:44}),
    glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})
   ]}>
    {arrow('left',previousLabel,onPrevious)}
    <SwiftText modifiers={[
     frame({width:capsuleWidth-88,height:44}),
     font({textStyle:'subheadline',weight:'medium'}),foregroundColor(colors.ink),lineLimit(1)
    ]}>{label}</SwiftText>
    {arrow('right',nextLabel,onNext,nextDisabled)}
   </HStack>
  </Host>
 </View>;
}
