import React from 'react';
import {ScrollView,Text,View} from 'react-native';
import {Carrot,Droplet,Droplets,Flame,Ham} from 'lucide-react-native';
import type {NutrientKey} from '../domain/types';
import {nutrientColors,spacing} from './tokens';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
export const visibleNutrients=['calories','protein','carbohydrates','total_fat','water'] as const;
export type VisibleNutrient=typeof visibleNutrients[number];
export const nutrientIconComponents={calories:Flame,protein:Ham,carbohydrates:Carrot,total_fat:Droplet,water:Droplets};
const format=(amount:number|null|undefined)=>{
 if(amount==null)return '—';
 return new Intl.NumberFormat(undefined,{maximumFractionDigits:Math.abs(amount)<10?1:0}).format(amount);
};
/** Shared circular icon surface for nutrients and portion metrics. */
export function CircularMetricBadge({color,size=19,children,testID}:{color:string;size?:number;children:React.ReactNode;testID?:string}){
 return <View testID={testID} accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={{width:size,height:size,borderRadius:size/2,backgroundColor:color,
   alignItems:'center',justifyContent:'center'}}>{children}</View>;
}
export function NutrientIcon({metric,size=21}:{metric:VisibleNutrient;size?:number}){
 const Icon=nutrientIconComponents[metric];
 return <CircularMetricBadge color={nutrientColors[metric]} size={size}>
  <Icon size={Math.round(size*.59)} strokeWidth={2.45} color="#FFFFFF"/>
 </CircularMetricBadge>;
}
/** When leading or singleLine is supplied, the canonical food row keeps ALL KPIs on one
 * horizontally pannable line at original icon sizes. All other usages retain
 * their existing wrapping behavior and geometry.
 */
export function NutrientStrip({nutrients,compact=true,leading,singleLine=false,columnWidth}:{
 nutrients:Partial<Record<NutrientKey,number|null>>;compact?:boolean;leading?:React.ReactNode;singleLine?:boolean;columnWidth?:number;
}){
 const body=<View style={{flexDirection:'row',flexWrap:leading||singleLine?'nowrap':'wrap',
  alignItems:'center',columnGap:compact?spacing.sm:spacing.md,rowGap:6}}>
  {leading}
  {visibleNutrients.map((metric,index)=><View key={metric} accessibilityLabel={nutrientDisplayLabel(metric,'full')+': '+(nutrients[metric]==null?'not reported':format(nutrients[metric])+(metric==='calories'?' kcal':metric==='water'?' mL':' g'))}
    style={{flexDirection:'row',alignItems:'center',gap:4,flexShrink:0,
     ...(columnWidth!==undefined&&index<visibleNutrients.length-1?{width:columnWidth}: {})}}>
   <NutrientIcon metric={metric} size={compact?19:23}/>
   <Text style={{fontSize:compact?12:13,fontWeight:'500',color:nutrientColors[metric],fontVariant:['tabular-nums']}}>
    {format(nutrients[metric])}
   </Text>
  </View>)}
 </View>;
 if(!leading&&!singleLine)return body;
 return <ScrollView horizontal directionalLockEnabled showsHorizontalScrollIndicator={false}
  style={{width:'100%'}}
  contentContainerStyle={{alignItems:'center'}}>{body}</ScrollView>;
}
