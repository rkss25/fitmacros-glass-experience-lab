import React from 'react';
import {Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {flatCardSurface,colors,typography} from './tokens';
import {FlatIconAction} from './FlatIconAction';

function PeriodArrow({label,disabled=false,onPress,direction}:{label:string;disabled?:boolean;onPress:()=>void;direction:'left'|'right'}){
 return <FlatIconAction label={label} onPress={onPress} disabled={disabled}
  style={{width:48,height:44,justifyContent:'center',alignItems:'center',borderRadius:22}}>
  {direction==='left'?<ChevronLeft size={22} color={colors.ink}/>:<ChevronRight size={22} color={colors.ink}/>}
 </FlatIconAction>;
}
/** Matte date navigation: stable card material, arrows grow without any pressed fill. */
export function PeriodNavPill({label,onPrevious,onNext,nextDisabled=false,testID='period-navigation-pill',previousLabel='Previous period',nextLabel='Next period'}:{
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;testID?:string;previousLabel?:string;nextLabel?:string;
}){
 return <View testID={testID} style={[flatCardSurface,{height:44,borderRadius:27,
  flexDirection:'row',alignItems:'center',overflow:'hidden'}]}>
   <PeriodArrow direction="left" label={previousLabel} onPress={onPrevious}/>
   <Text numberOfLines={1} style={{flex:1,textAlign:'center',fontSize:typography.secondary,fontWeight:'500',color:colors.ink}}>
    {label}
   </Text>
   <PeriodArrow direction="right" label={nextLabel} onPress={onNext} disabled={nextDisabled}/>
 </View>;
}
