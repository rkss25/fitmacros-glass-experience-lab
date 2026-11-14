import React from 'react';
import {View,useWindowDimensions} from 'react-native';
import {Button,HStack,Host,Text as SwiftText} from '@expo/ui/swift-ui';
import {disabled as nativeDisabled,frame,labelStyle,lineLimit} from '@expo/ui/swift-ui/modifiers';
import {spacing} from './tokens';

/** One native period selector for metric detail and weekly Goals.
 * Apple's standard buttons own feedback and motion. The period label is
 * content, not a hand-painted Liquid Glass capsule or animated selection.
 */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',
 previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;
 testID?:string;previousLabel?:string;nextLabel?:string;
}){
 const {width}=useWindowDimensions();
 const available=Math.min(370,Math.max(220,width-2*spacing.screen));
 return <View testID={testID} style={{width:available,height:48,alignSelf:'center'}}>
  <Host style={{width:available,height:48}}>
   <HStack spacing={8} modifiers={[frame({width:available,height:48})]}>
    <Button label={previousLabel} systemImage="chevron.left" onPress={onPrevious}
     modifiers={[frame({width:44,height:44}),labelStyle('iconOnly')]}/>
    <SwiftText modifiers={[frame({width:available-104,height:44}),lineLimit(1)]}>{label}</SwiftText>
    <Button label={nextLabel} systemImage="chevron.right" onPress={onNext}
     modifiers={[frame({width:44,height:44}),labelStyle('iconOnly'),
      ...(nextDisabled?[nativeDisabled(true)]:[])]}/>
   </HStack>
  </Host>
 </View>;
}
