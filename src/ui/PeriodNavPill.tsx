import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {GlassSurface} from './GlassSurface';
import {colors} from './tokens';
import {pressFeedback} from './interactionMotion';

/** Shared interactive Liquid Glass period navigation, native on supported iOS. */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;testID?:string;previousLabel?:string;nextLabel?:string;
}){
 return <GlassSurface radius={27} variant="quiet" style={{height:44,borderRadius:27,overflow:'hidden'}}>
  <View testID={testID} style={{height:44,flexDirection:'row',alignItems:'center'}}>
   <Pressable accessibilityRole="button" accessibilityLabel={previousLabel}
    onPress={onPrevious} style={({pressed})=>[{width:48,height:44,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon')]}>
    <ChevronLeft size={22} color={colors.ink}/>
   </Pressable>
   <Text numberOfLines={1} style={{flex:1,textAlign:'center',fontSize:14,fontWeight:'500',color:colors.ink}}>
    {label}
   </Text>
   <Pressable accessibilityRole="button" accessibilityLabel={nextLabel}
    accessibilityState={{disabled:nextDisabled}} disabled={nextDisabled} onPress={onNext}
    style={({pressed})=>[{width:48,height:44,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon'),nextDisabled&&{opacity:.32}]}>
    <ChevronRight size={22} color={colors.ink}/>
   </Pressable>
  </View>
 </GlassSurface>;
}
