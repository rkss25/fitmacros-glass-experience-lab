import React from 'react';
import {Text,TextInput,View} from 'react-native';
import {Minus,Plus} from 'lucide-react-native';
import {MIN_SERVING,parsePortion,stepServing,validPortion,type MeasureUnit,type PortionDraft} from '../domain/servingAmount';
import {colors,controlSizes,spacing,fixedModalCardFill} from './tokens';
import {FlatIconAction} from './FlatIconAction';
import {managerListRowStyle,managerMenuRow} from './SharedList';

type NumericPillProps={label:string;value:string;onChange:(value:string)=>void;
 leading?:React.ReactNode;trailing?:React.ReactNode;testID?:string;flex?:number;minWidth?:number};
/** Shared outlined number control. The label notch and the actual input stay
 * on one compact pill; the adjacent controls retain 44pt touch targets. */
export function FloatingNumberPill({label,value,onChange,leading,trailing,testID,flex=1,minWidth=0}:NumericPillProps){
 return <View style={{flex,minWidth,height:controlSizes.icon,borderRadius:controlSizes.icon/2,
  borderWidth:1,borderColor:colors.line,flexDirection:'row',alignItems:'center',justifyContent:'center'}}>
  {leading}
  <TextInput accessibilityLabel={label} testID={testID} keyboardType="decimal-pad"
   value={value} onChangeText={onChange} selectTextOnFocus
   style={{flex:1,minWidth:0,height:controlSizes.icon-2,paddingHorizontal:0,
    paddingVertical:0,textAlign:'center',color:colors.ink,fontSize:15,fontVariant:['tabular-nums']}}/>
  {trailing}
  <View pointerEvents="none" accessible={false} style={{position:'absolute',left:0,right:0,top:-8,alignItems:'center'}}>
   <Text numberOfLines={1} style={{backgroundColor:fixedModalCardFill,paddingHorizontal:spacing.xs,fontSize:10,
    color:colors.muted,textAlign:'center'}}>{label}</Text>
  </View>
 </View>;
}
const inputDraft=(text:string)=>text.replace(',','.');
export function PortionFields({portion,onChange,unit,gramsPerMl,index=0,amountTestID='food-details-amount'}:{
 portion:PortionDraft;onChange:(portion:PortionDraft)=>void;unit:MeasureUnit;gramsPerMl?:number;index?:number;amountTestID?:string;
}){
 const serving=parsePortion(portion.serving);
 const next=(direction:-1|1)=>({...portion,serving:stepServing(portion.serving,direction)});
 const canDecrease=Number.isFinite(serving)&&serving>MIN_SERVING&&validPortion(next(-1),unit,gramsPerMl);
 const canIncrease=validPortion(next(1),unit,gramsPerMl);
 return <View style={{...managerListRowStyle(index),paddingTop:8,paddingBottom:2,gap:spacing.sm}}>
  <Text numberOfLines={1} style={{...managerMenuRow.label,color:colors.ink}}>Portion</Text>
  <FloatingNumberPill label="Serving" value={portion.serving} onChange={text=>onChange({...portion,serving:inputDraft(text)})}
   flex={1.5} minWidth={126} testID="food-details-serving"
   leading={<FlatIconAction immediate label="Decrease serving by 0.25" disabled={!canDecrease}
    onPress={()=>{if(canDecrease)onChange(next(-1));}}>
    <Minus size={17} color={colors.accent} opacity={canDecrease?1:.35}/></FlatIconAction>}
   trailing={<FlatIconAction immediate label="Increase serving by 0.25" disabled={!canIncrease}
    onPress={()=>{if(canIncrease)onChange(next(1));}}>
    <Plus size={17} color={colors.accent} opacity={canIncrease?1:.35}/></FlatIconAction>}/>
  <FloatingNumberPill label={unit==='mL'?'Volume (ml)':'Weight (g)'} value={portion.weight} minWidth={66}
   testID={amountTestID} onChange={text=>onChange({...portion,weight:inputDraft(text)})}/>
 </View>;
}
