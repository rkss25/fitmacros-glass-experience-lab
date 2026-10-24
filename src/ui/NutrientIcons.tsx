import React from 'react';
import {Text,View} from 'react-native';
import {Carrot,Droplet,Droplets,Flame,Ham} from 'lucide-react-native';
import type {NutrientKey} from '../domain/types';
import {nutrientColors,nutrientBadgeIconColor} from './tokens';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
export const visibleNutrients=['calories','protein','carbohydrates','total_fat','water'] as const;
export type VisibleNutrient=typeof visibleNutrients[number];
export const nutrientIconComponents={calories:Flame,protein:Ham,carbohydrates:Carrot,total_fat:Droplet,water:Droplets};
const format=(amount:number|null|undefined)=>{
 if(amount==null)return '—';
 return new Intl.NumberFormat(undefined,{maximumFractionDigits:Math.abs(amount)<10?1:0}).format(amount);
};
export function NutrientIcon({metric,size=21}:{metric:VisibleNutrient;size?:number}){
 const Icon=nutrientIconComponents[metric];
 return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={{width:size,height:size,borderRadius:size/2,backgroundColor:nutrientColors[metric],
   alignItems:'center',justifyContent:'center'}}>
  <Icon size={Math.round(size*.59)} strokeWidth={2.45} color={nutrientBadgeIconColor(metric)}/>
 </View>;
}
export function NutrientStrip({nutrients,compact=true}:{nutrients:Partial<Record<NutrientKey,number|null>>;compact?:boolean}){
 return <View style={{flexDirection:'row',flexWrap:'wrap',alignItems:'center',columnGap:compact?8:12,rowGap:6}}>
  {visibleNutrients.map(metric=><View key={metric} accessibilityLabel={nutrientDisplayLabel(metric,'full')+': '+(nutrients[metric]==null?'not reported':format(nutrients[metric])+(metric==='calories'?' kcal':metric==='water'?' mL':' g'))}
    style={{flexDirection:'row',alignItems:'center',gap:4}}>
   <NutrientIcon metric={metric} size={compact?19:23}/>
   <Text style={{fontSize:compact?12:13,fontWeight:'500',color:nutrientColors[metric],fontVariant:['tabular-nums']}}>
    {format(nutrients[metric])}
   </Text>
  </View>)}
 </View>;
}
