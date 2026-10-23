import React from 'react';
import {Animated,Pressable,Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {flatCardSurface,colors} from './tokens';
import {usePressPop} from './usePressPop';

function PeriodArrow({label,disabled=false,onPress,direction}:{label:string;disabled?:boolean;onPress:()=>void;direction:'left'|'right'}){
 const {scale,trigger,release,runAction}=usePressPop({minimumMs:140,nativeGrowth:true});
 const iconScale=scale.interpolate({inputRange:[1,1.13],outputRange:[1,1.06],extrapolate:'clamp'});
 return <Pressable accessibilityRole="button" accessibilityLabel={label}
  accessibilityState={{disabled}} disabled={disabled}
  onPressIn={trigger} onPressOut={release} onPress={()=>runAction(onPress)}
  style={{width:48,height:44,justifyContent:'center',alignItems:'center',opacity:disabled?.32:1}}>
  <Animated.View style={{transform:[{scale:iconScale}]}}>
   {direction==='left'?<ChevronLeft size={22} color={colors.ink}/>:<ChevronRight size={22} color={colors.ink}/>}
  </Animated.View>
 </Pressable>;
}
/** Matte date navigation: same content-card fill, with intentional small-arrow feedback. */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;testID?:string;previousLabel?:string;nextLabel?:string;
}){
 return <View testID={testID} style={[flatCardSurface,{height:44,borderRadius:27,
  flexDirection:'row',alignItems:'center',overflow:'hidden'}]}>
   <PeriodArrow direction="left" label={previousLabel} onPress={onPrevious}/>
   <Text numberOfLines={1} style={{flex:1,textAlign:'center',fontSize:14,fontWeight:'500',color:colors.ink}}>
    {label}
   </Text>
   <PeriodArrow direction="right" label={nextLabel} onPress={onNext} disabled={nextDisabled}/>
 </View>;
}
