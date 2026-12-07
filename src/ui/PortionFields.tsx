import React from 'react';
import {Text,TextInput,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {Minus,Plus} from 'lucide-react-native';
import {MIN_SERVING,parsePortion,stepServing,validPortion,type MeasureUnit,type PortionDraft} from '../domain/servingAmount';
import {colors,controlSizes,flatSelectionColor,spacing,textRoles} from './tokens';
import {CompactDialogSurfaceContext} from './presentationSurface';
import {FlatIconAction} from './FlatIconAction';
import {managerListRowStyle,managerMenuRow} from './SharedList';

type NumericPillProps={label:string;value:string;onChange:(value:string)=>void;
 leading?:React.ReactNode;trailing?:React.ReactNode;testID?:string};
/** Equal-sized numeric pills for the two independent portion rows. Labels
 * belong to the row, not a tiny duplicated floating caption. */
const portionInputWidth=148;
export function PortionNumberPill({label,value,onChange,leading,trailing,testID}:NumericPillProps){
 const compact=React.useContext(CompactDialogSurfaceContext);
 const {width,fontScale}=useWindowDimensions();
 const stacked=compact&&(width<350||fontScale>1.25);
 const fieldHeight=compact?Math.max(controlSizes.icon,Math.ceil(20*fontScale+10)):controlSizes.icon;
 return <View style={{width:stacked?'100%':portionInputWidth,...(compact?{minHeight:fieldHeight}:{height:controlSizes.icon}),borderRadius:fieldHeight/2,
  borderWidth:compact?0:1,borderColor:colors.line,...(compact?{backgroundColor:flatSelectionColor}:{}),
  flexDirection:'row',alignItems:'center',justifyContent:'center'}}>
  {leading}
  <TextInput accessibilityLabel={label} testID={testID} keyboardType="decimal-pad"
   value={value} onChangeText={onChange} selectTextOnFocus
   style={{flex:1,minWidth:0,height:fieldHeight-2,paddingHorizontal:0,
    paddingVertical:0,textAlign:'center',color:colors.ink,...managerMenuRow.value,fontVariant:['tabular-nums']}}/>
  {trailing}
 </View>;
}
const inputDraft=(text:string)=>text.replace(',','.');
export function PortionFields({portion,onChange,unit,gramsPerMl,index=0,amountTestID='food-details-amount',servingTestID='food-details-serving',validateDraft}:{
 portion:PortionDraft;onChange:(portion:PortionDraft)=>void;unit:MeasureUnit;gramsPerMl?:number;index?:number;amountTestID?:string;servingTestID?:string;validateDraft?:(draft:PortionDraft)=>boolean;
}){
 const compact=React.useContext(CompactDialogSurfaceContext);
 const {width,fontScale}=useWindowDimensions();
 const stacked=compact&&(width<350||fontScale>1.25);
 const rowStyle=(rowIndex:number):ViewStyle=>compact?{
  flexDirection:stacked?'column':'row',alignItems:stacked?'stretch':'center',
  minHeight:controlSizes.icon,gap:spacing.sm,paddingVertical:spacing.xs
 }:managerListRowStyle(rowIndex);
 const labelStyle=compact?{...textRoles.fieldLabel,color:colors.ink,minWidth:0,...(stacked?{}:{flex:1})}:
  {...managerMenuRow.label,color:colors.ink,flex:1};
 const serving=parsePortion(portion.serving);
 const next=(direction:-1|1)=>({...portion,serving:stepServing(portion.serving,direction)});
 const validate=validateDraft??((draft:PortionDraft)=>validPortion(draft,unit,gramsPerMl));
 const canDecrease=Number.isFinite(serving)&&serving>MIN_SERVING&&validate(next(-1));
 const canIncrease=validate(next(1));
 const weightLabel=unit==='mL'?'Volume (ml)':'Weight (g)';
 return <>
  <View style={rowStyle(index)}>
   <Text numberOfLines={compact?undefined:1} style={labelStyle}>{weightLabel}</Text>
   <PortionNumberPill label={weightLabel} value={portion.weight}
    testID={amountTestID} onChange={text=>onChange({...portion,weight:inputDraft(text)})}/>
  </View>
  <View style={rowStyle(index+1)}>
   <Text numberOfLines={compact?undefined:1} style={labelStyle}>Serving</Text>
   <PortionNumberPill label="Serving" value={portion.serving} onChange={text=>onChange({...portion,serving:inputDraft(text)})}
    testID={servingTestID}
    leading={<FlatIconAction immediate label="Decrease serving by 0.25" disabled={!canDecrease}
     onPress={()=>{if(canDecrease)onChange(next(-1));}}>
     <Minus size={17} color={colors.accent} opacity={canDecrease?1:.35}/></FlatIconAction>}
    trailing={<FlatIconAction immediate label="Increase serving by 0.25" disabled={!canIncrease}
     onPress={()=>{if(canIncrease)onChange(next(1));}}>
     <Plus size={17} color={colors.accent} opacity={canIncrease?1:.35}/></FlatIconAction>}/>
  </View>
 </>;
}
