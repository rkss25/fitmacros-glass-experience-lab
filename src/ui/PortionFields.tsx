import React,{useState} from 'react';
import {Text,TextInput,View} from 'react-native';
import {Minus,Plus} from 'lucide-react-native';
import {amountFromServing,MIN_SERVING,numberText,parsePortion,servingFromAmount,stepServingAmount,measuredToGrams,type MeasureUnit} from '../domain/servingAmount';
import {colors,controlSizes,spacing,fixedModalCardFill} from './tokens';
import {FlatIconAction} from './FlatIconAction';
import {sharedListRowStyle} from './SharedList';

type NumericPillProps={label:string;value:string;onChange:(value:string)=>void;
 onFocus?:()=>void;onBlur?:()=>void;leading?:React.ReactNode;trailing?:React.ReactNode;testID?:string};
/** Reusable compact outlined numeric field, with a centered floating label
 * and one optional accessory on each side. Inputs never share a press target. */
export function FloatingNumberPill({label,value,onChange,onFocus,onBlur,leading,trailing,testID}:NumericPillProps){
 return <View style={{flex:1,minWidth:0,minHeight:controlSizes.icon,borderRadius:controlSizes.icon/2,
  borderWidth:1,borderColor:colors.line,flexDirection:'row',alignItems:'center',justifyContent:'center'}}>
  {leading}
  <TextInput accessibilityLabel={label} testID={testID} keyboardType="decimal-pad"
   value={value} onChangeText={onChange} onFocus={onFocus} onBlur={onBlur}
   selectTextOnFocus style={{flex:1,minWidth:0,height:controlSizes.icon-2,paddingHorizontal:0,
    paddingVertical:0,textAlign:'center',color:colors.ink,fontSize:16,fontVariant:['tabular-nums']}}/>
  {trailing}
  <View pointerEvents="none" accessible={false} style={{position:'absolute',left:0,right:0,top:-8,alignItems:'center'}}>
   <Text style={{backgroundColor:fixedModalCardFill,paddingHorizontal:spacing.xs,fontSize:11,
    color:colors.muted,textAlign:'center'}}>{label}</Text>
  </View>
 </View>;
}
const inputDraft=(text:string)=>text.replace(',','.');
export function PortionFields({amount,onChange,reference,unit,gramsPerMl,index=0,amountTestID='food-details-amount'}:{
 amount:string;onChange:(amount:string)=>void;reference:number;unit:MeasureUnit;gramsPerMl?:number;index?:number;amountTestID?:string;
}){
 const [servingDraft,setServingDraft]=useState<string|null>(null);
 const numeric=parsePortion(amount);
 const serving=servingFromAmount(numeric,reference);
 const step=(direction:-1|1)=>stepServingAmount(numeric,reference,direction);
 const allowed=(value:number)=>{
  const mass=measuredToGrams(value,unit,gramsPerMl);
  return Number.isFinite(mass)&&mass>0&&mass<=5000;
 };
 const changeServing=(text:string)=>{
  const next=inputDraft(text);
  setServingDraft(next);
  const measured=amountFromServing(parsePortion(next),reference);
  onChange(Number.isFinite(measured)?numberText(measured):'');
 };
 const adjust=(direction:-1|1)=>{
  const next=step(direction);
  if(!allowed(next))return;
  setServingDraft(null);onChange(numberText(next));
 };
 return <View style={{...sharedListRowStyle(index),gap:spacing.sm}}>
  <FloatingNumberPill label="Serving" value={servingDraft??numberText(serving)} onChange={changeServing}
   onFocus={()=>setServingDraft(numberText(serving))} onBlur={()=>setServingDraft(null)}
   testID="food-details-serving"
   leading={<FlatIconAction immediate label="Decrease serving by 0.25"
    disabled={!Number.isFinite(serving)||serving<=MIN_SERVING||!allowed(step(-1))}
    onPress={()=>adjust(-1)}><Minus size={17} color={colors.accent}
     opacity={!Number.isFinite(serving)||serving<=MIN_SERVING||!allowed(step(-1)) ? 0.35 : 1}/></FlatIconAction>}
   trailing={<FlatIconAction immediate label="Increase serving by 0.25"
    disabled={!allowed(step(1))} onPress={()=>adjust(1)}>
    <Plus size={17} color={colors.accent} opacity={!allowed(step(1)) ? 0.35 : 1}/></FlatIconAction>}/>
  <FloatingNumberPill label={unit==='mL'?'Volume (ml)':'Weight (g)'} value={amount}
   testID={amountTestID} onChange={text=>{setServingDraft(null);onChange(inputDraft(text));}}/>
 </View>;
}
