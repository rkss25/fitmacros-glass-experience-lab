import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {flatTrackSurface,colors} from './tokens';
import {pressFeedback} from './interactionMotion';

/** Plain shared period/date range navigation. Only the separate period TAB highlighter is glass. */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;testID?:string;previousLabel?:string;nextLabel?:string;
}){
 return <View testID={testID} style={[flatTrackSurface,{height:44,borderRadius:27,
  flexDirection:'row',alignItems:'center',overflow:'hidden'}]}>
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
 </View>;
}
