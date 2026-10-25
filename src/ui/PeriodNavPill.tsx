import React from 'react';
import {Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {flatCardSurface,colors} from './tokens';
import {MatteAction} from './MatteAction';

function PeriodArrow({label,disabled=false,onPress,direction}:{label:string;disabled?:boolean;onPress:()=>void;direction:'left'|'right'}){
 return <MatteAction label={label} onPress={onPress} disabled={disabled} kind="row"
  style={{width:48,height:44,justifyContent:'center',alignItems:'center',borderRadius:22}}>
  {direction==='left'?<ChevronLeft size={22} color={colors.ink}/>:<ChevronRight size={22} color={colors.ink}/>}
 </MatteAction>;
}
/** Matte date navigation: same content-card fill; arrows use surface-fill feedback, never glass bloom. */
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
