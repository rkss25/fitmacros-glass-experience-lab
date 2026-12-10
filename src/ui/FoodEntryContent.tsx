import React from 'react';
import {Text,View,ScrollView,useWindowDimensions,type ViewStyle} from 'react-native';
import type {NutrientKey} from '../domain/types';
import {gramsToMeasured} from '../domain/servingAmount';
import {displayNumber} from './metricMath';
import {MetricGlyph} from './MetricGlyph';
import {NutrientStrip,visibleNutrients} from './NutrientIcons';
import {compactTextLineLimit} from './compactTextLineLimit';
import {colors,spacing} from './tokens';
import {moreActionPlacement,moreActionTitleHeight} from './NativeActionMenu';

/** The shared row grows to its actual content: three lines, no fixed clip. */
export const foodEntryRowLayout:ViewStyle={
 width:'100%',minHeight:88,borderRadius:16,
 paddingHorizontal:12,paddingVertical:11,justifyContent:'center'
};
export const foodEntryLogRowLayout:ViewStyle={
 ...foodEntryRowLayout,minHeight:74,paddingHorizontal:0,paddingVertical:4
};

type MetricValues=Partial<Record<NutrientKey,number|null>>;
type EntryMetricValues={grams:number;measureUnit?:'g'|'mL';gramsPerMl?:number;nutrients:MetricValues};
function measuredText({grams,measureUnit='g',gramsPerMl}:Omit<EntryMetricValues,'nutrients'>){
 const measured=gramsToMeasured(grams,measureUnit,gramsPerMl);
 return displayNumber(Number.isFinite(measured)?measured:grams)+' '+(Number.isFinite(measured)&&measureUnit==='mL'?'ml':'g');
}
/** One compact grid for the entire card, with room for larger values and
 * Dynamic Type. All metric badges retain the canonical 19pt circle. */
export function foodEntryMetricColumnWidth(fontScale:number,entries:readonly EntryMetricValues[],totals?:MetricValues){
 const values=[...entries.flatMap(entry=>[measuredText(entry),...visibleNutrients.map(metric=>displayNumber(entry.nutrients[metric]))]),
  ...visibleNutrients.map(metric=>displayNumber(totals?.[metric]))];
 return Math.max(58,23+Math.ceil(Math.max(5,...values.map(value=>value.length))*7*Math.max(1,fontScale)));
}

/** Diary and confirmation retain the three-row body. Discovery reserves a fourth line.
 * The name alone reserves More space; portion and nutrition use full width.
 * An entry's parent owns hitboxes, menu actions and persistence. */
export function FoodEntryContent({name,grams,serving,measureUnit='g',gramsPerMl,nutrients,trailingAction,metricColumnWidth,resultDetail,descriptor}:{
 name:string;grams:number;serving:number;measureUnit?:'g'|'mL';gramsPerMl?:number;
 nutrients:MetricValues;trailingAction?:React.ReactNode;metricColumnWidth?:number;resultDetail?:string;descriptor?:string;
}){
 const {fontScale}=useWindowDimensions();
 const discovery=resultDetail!==undefined;
 const nameHeight=Math.ceil(20*Math.max(1,fontScale)),detailHeight=Math.ceil(16*Math.max(1,fontScale)),metricHeight=Math.max(19,detailHeight);
 const amountText=measuredText({grams,measureUnit,gramsPerMl});
 const count=Number.isFinite(serving)?serving.toLocaleString(undefined,{maximumFractionDigits:6}):'—';
 const columnWidth=metricColumnWidth??foodEntryMetricColumnWidth(fontScale,[{grams,measureUnit,gramsPerMl,nutrients}]);
 return <View style={{gap:6,minWidth:0}}>
  <View testID="food-entry-name-row" style={{minHeight:trailingAction?moreActionTitleHeight:undefined,justifyContent:'center',
   paddingRight:trailingAction?48:0,...(discovery?{height:nameHeight}:{})}}>
   <Text selectable={false} numberOfLines={discovery?1:compactTextLineLimit(fontScale,2)}
    style={{fontSize:15,fontWeight:'500',color:colors.ink,...(discovery?{lineHeight:20}:{})}}>{name}</Text>
   {trailingAction&&<View style={{...moreActionPlacement,zIndex:1}}>{trailingAction}</View>}
  </View>
  <View testID="food-entry-detail-row" style={{...(discovery?{height:detailHeight}:{minHeight:detailHeight}),justifyContent:'center'}}>
   <Text numberOfLines={discovery?1:compactTextLineLimit(fontScale,2)}
    style={{fontSize:12,lineHeight:16,color:colors.muted}}>{descriptor||resultDetail||'Food entry'}</Text>
  </View>
  <SearchPortionLine enabled={discovery} height={metricHeight}>
  <View testID="food-entry-portion-row" style={{flexDirection:'row',flexWrap:discovery?'nowrap':'wrap',alignItems:'center',columnGap:spacing.sm,rowGap:spacing.xs}}>
   <View accessible accessibilityLabel={'Amount: '+amountText} style={{width:columnWidth,flexShrink:0,flexDirection:'row',alignItems:'center',gap:4}}>
    <MetricGlyph metric="weight" size={19} badge/>
    <Text style={{fontSize:12,fontWeight:'500',color:colors.muted,fontVariant:['tabular-nums']}}>{amountText}</Text>
   </View>
   <View accessible accessibilityLabel={count+(serving===1?' serving':' servings')} style={{flexDirection:'row',alignItems:'center',gap:4}}>
    <MetricGlyph metric="serving" size={19} badge/>
    <Text style={{fontSize:12,fontWeight:'500',color:colors.muted,fontVariant:['tabular-nums']}}>{count} {serving===1?'serving':'servings'}</Text>
   </View>
  </View>
  </SearchPortionLine>
  <View testID="food-entry-nutrients-row" style={discovery?{height:metricHeight,justifyContent:'center'}:undefined}><NutrientStrip compact singleLine nutrients={nutrients} columnWidth={columnWidth}/></View>
 </View>;
}

/** Discovery reserves one font-scale-aware line; long values can pan instead
 * of wrapping. Diary and confirmation keep their original three-row layout. */
function SearchPortionLine({enabled,height,children}:{enabled:boolean;height:number;children:React.ReactNode}){
 return enabled?<ScrollView horizontal directionalLockEnabled showsHorizontalScrollIndicator={false}
  style={{height,width:'100%',flexGrow:0}} contentContainerStyle={{alignItems:'center'}}>{children}</ScrollView>:<>{children}</>;
}

/** Shared Logs/confirmation Total header. Only the caller decides whether
 * the More trigger is available; the summary presentation is identical. */
export function FoodEntryTotal({count,nutrients,trailingAction,nutrientsTestID,metricColumnWidth}:{
 count:number;nutrients:Partial<Record<NutrientKey,number|null>>;
 trailingAction?:React.ReactNode;nutrientsTestID?:string;metricColumnWidth?:number;
}){
 return <View style={{gap:spacing.xs}}>
  <View style={{minHeight:moreActionTitleHeight,justifyContent:'center',paddingRight:trailingAction?48:0}}>
   <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
   {trailingAction&&<View style={moreActionPlacement}>{trailingAction}</View>}
  </View>
  <Text style={{fontSize:12.5,color:colors.muted}}>{count} {count===1?'Entry':'Entries'}</Text>
  <View testID={nutrientsTestID} style={{paddingTop:spacing.xs}}>
   <NutrientStrip nutrients={nutrients} singleLine={metricColumnWidth!==undefined} columnWidth={metricColumnWidth}/>
  </View>
 </View>;
}
