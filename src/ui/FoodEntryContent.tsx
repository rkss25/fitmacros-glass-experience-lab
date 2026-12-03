import React from 'react';
import {Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import type {NutrientKey} from '../domain/types';
import {gramsToMeasured} from '../domain/servingAmount';
import {displayNumber} from './metricMath';
import {MetricGlyph} from './MetricGlyph';
import {NutrientStrip} from './NutrientIcons';
import {compactTextLineLimit} from './compactTextLineLimit';
import {colors,metricColor} from './tokens';

/** Shared row geometry. The Logs Pressable and Log Food selection Pressable
 * keep their own actions but MUST use the same compact anatomy and bounds.
 */
export const foodEntryRowLayout:ViewStyle={
 width:'100%',minHeight:76,borderRadius:16,
 paddingHorizontal:12,paddingVertical:11,justifyContent:'center'
};
/** Logs already supplies a 16pt inset through its enclosing meal card.
 * Do not add a second horizontal inset, and keep the same content compact.
 * Other grouped-list callers continue using sharedListRowStyle.
 */
export const foodEntryLogRowLayout:ViewStyle={
 ...foodEntryRowLayout,minHeight:54,paddingHorizontal:0,paddingVertical:4
};

/** One canonical compact food-entry presentation for Logs, Quick Log's
 * Favorites/Recents, Page 2 results and source/selection details.
 * Parent components still own their original hitboxes and navigation.
 * No dedicated quantity line: measured amount leads the KPI strip.
 */
export function FoodEntryContent({name,grams,measureUnit='g',gramsPerMl,nutrients}:{
 name:string;grams:number;measureUnit?:'g'|'mL';gramsPerMl?:number;
 nutrients:Partial<Record<NutrientKey,number|null>>;
}){
 const {fontScale}=useWindowDimensions();
 const measured=gramsToMeasured(grams,measureUnit,gramsPerMl);
 const amount=Number.isFinite(measured)?measured:grams;
 const unit=Number.isFinite(measured)?(measureUnit==='mL'?'ml':'g'):'g';
 return <View style={{gap:5,minWidth:0}}>
  <Text selectable={false} numberOfLines={compactTextLineLimit(fontScale,2)}
   style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{name}</Text>
  <NutrientStrip compact nutrients={nutrients} leading={
   <View accessible accessibilityLabel={'Amount: '+displayNumber(amount)+' '+unit}
    style={{flexDirection:'row',alignItems:'center',gap:4}}>
    <MetricGlyph metric="weight" size={19} badge/>
    <Text style={{fontSize:12,fontWeight:'500',color:metricColor('weight'),
     fontVariant:['tabular-nums']}}>{displayNumber(amount)} {unit}</Text>
   </View>}/>
 </View>;
}
