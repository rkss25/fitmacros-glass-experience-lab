import React from 'react';
import {Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {Weight} from 'lucide-react-native';
import type {NutrientKey} from '../domain/types';
import {gramsToMeasured} from '../domain/servingAmount';
import {displayNumber} from './metricMath';
import {NumbersGlyph} from './NumbersGlyph';
import {NutrientStrip} from './NutrientIcons';
import {compactTextLineLimit} from './compactTextLineLimit';
import {colors} from './tokens';

/** The shared row grows to its actual content: three lines, no fixed clip. */
export const foodEntryRowLayout:ViewStyle={
 width:'100%',minHeight:88,borderRadius:16,
 paddingHorizontal:12,paddingVertical:11,justifyContent:'center'
};
export const foodEntryLogRowLayout:ViewStyle={
 ...foodEntryRowLayout,minHeight:74,paddingHorizontal:0,paddingVertical:4
};

/** All diary, discovery and confirmation entries use this three-row body.
 * The name alone reserves More space; portion and nutrition use full width.
 * An entry's parent owns hitboxes, menu actions and persistence. */
export function FoodEntryContent({name,grams,serving,measureUnit='g',gramsPerMl,nutrients,trailingAction}:{
 name:string;grams:number;serving:number;measureUnit?:'g'|'mL';gramsPerMl?:number;
 nutrients:Partial<Record<NutrientKey,number|null>>;trailingAction?:React.ReactNode;
}){
 const {fontScale}=useWindowDimensions();
 const measured=gramsToMeasured(grams,measureUnit,gramsPerMl);
 const amount=Number.isFinite(measured)?measured:grams;
 const unit=Number.isFinite(measured)?(measureUnit==='mL'?'ml':'g'):'g';
 const count=Number.isFinite(serving)?serving.toLocaleString(undefined,{maximumFractionDigits:6}):'—';
 return <View style={{gap:5,minWidth:0}}>
  <View testID="food-entry-name-row" style={{minHeight:trailingAction?44:undefined,justifyContent:'center',
   paddingRight:trailingAction?48:0}}>
   <Text selectable={false} numberOfLines={compactTextLineLimit(fontScale,2)}
    style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{name}</Text>
   {trailingAction&&<View style={{position:'absolute',right:0,top:0,width:44,height:44,zIndex:1}}>{trailingAction}</View>}
  </View>
  <View testID="food-entry-portion-row" style={{flexDirection:'row',flexWrap:'wrap',alignItems:'center',columnGap:16,rowGap:4}}>
   <View accessible accessibilityLabel={'Amount: '+displayNumber(amount)+' '+unit} style={{flexDirection:'row',alignItems:'center',gap:4}}>
    <Weight size={17} strokeWidth={2} color={colors.muted}/>
    <Text style={{fontSize:12,fontWeight:'500',color:colors.muted,fontVariant:['tabular-nums']}}>{displayNumber(amount)} {unit}</Text>
   </View>
   <View accessible accessibilityLabel={count+(serving===1?' serving':' servings')} style={{flexDirection:'row',alignItems:'center',gap:4}}>
    <NumbersGlyph size={17} color={colors.muted}/>
    <Text style={{fontSize:12,fontWeight:'500',color:colors.muted,fontVariant:['tabular-nums']}}>{count} {serving===1?'serving':'servings'}</Text>
   </View>
  </View>
  <View testID="food-entry-nutrients-row"><NutrientStrip compact singleLine nutrients={nutrients}/></View>
 </View>;
}
