import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {GlassSurface} from './Shell';
import {colors} from './tokens';

/** Same silver, borderless period control for diary and Insights detail charts. */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;testID?:string;previousLabel?:string;nextLabel?:string;
}){
 return <GlassSurface style={{height:50,borderRadius:27,overflow:'hidden'}}>
  <View testID={testID} style={{height:50,flexDirection:'row',alignItems:'center'}}>
   <Pressable accessibilityRole="button" accessibilityLabel={previousLabel}
    onPress={onPrevious} style={{width:52,height:50,justifyContent:'center',alignItems:'center'}}>
    <ChevronLeft size={22} color={colors.ink}/>
   </Pressable>
   <Text numberOfLines={1} style={{flex:1,textAlign:'center',fontSize:15,fontWeight:'500',color:colors.ink}}>
    {label}
   </Text>
   <Pressable accessibilityRole="button" accessibilityLabel={nextLabel}
    accessibilityState={{disabled:nextDisabled}} disabled={nextDisabled} onPress={onNext}
    style={{width:52,height:50,justifyContent:'center',alignItems:'center',opacity:nextDisabled?.32:1}}>
    <ChevronRight size={22} color={colors.ink}/>
   </Pressable>
  </View>
 </GlassSurface>;
}
