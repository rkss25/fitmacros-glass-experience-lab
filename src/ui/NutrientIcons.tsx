import React from 'react';
import {Text,View} from 'react-native';
import {Carrot,Droplet,Droplets,Flame,Ham} from 'lucide-react-native';
import type {NutrientKey} from '../domain/types';
import {nutrientColors} from './tokens';

export const visibleNutrients=['calories','protein','carbohydrates','total_fat','water'] as const;
export type VisibleNutrient=typeof visibleNutrients[number];
const icons={calories:Flame,protein:Ham,carbohydrates:Carrot,total_fat:Droplet,water:Droplets};
const names={calories:'Calories',protein:'Protein',carbohydrates:'Carbs',total_fat:'Fat',water:'Water'};
const format=(amount:number|null|undefined)=>{
 if(amount==null)return '—';
 return new Intl.NumberFormat(undefined,{maximumFractionDigits:amount<10?1:0}).format(amount);
};
export function NutrientIcon({metric,size=22}:{metric:VisibleNutrient;size?:number}){
 const Icon=icons[metric];
 return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={{width:size,height:size,borderRadius:size/2,backgroundColor:nutrientColors[metric],
   alignItems:'center',justifyContent:'center',shadowColor:nutrientColors[metric],
   shadowOffset:{width:0,height:3},shadowRadius:2,shadowOpacity:.2,elevation:2}}>
  <Icon size={Math.round(size*.6)} strokeWidth={2.5} color="#FFFFFF"/>
 </View>;
}
export function NutrientStrip({nutrients,compact=true}:{nutrients:Partial<Record<NutrientKey,number|null>>;compact?:boolean}){
 return <View style={{flexDirection:'row',flexWrap:'wrap',alignItems:'center',columnGap:compact?9:15,rowGap:8}}>
  {visibleNutrients.map(metric=><View key={metric} accessibilityLabel={names[metric]+': '+(nutrients[metric]==null?'not reported':format(nutrients[metric])+(metric==='calories'?' kcal':' g'))}
    style={{flexDirection:'row',alignItems:'center',gap:4}}>
   <NutrientIcon metric={metric} size={compact?21:25}/>
   <Text style={{fontSize:compact?12:13,fontWeight:'700',color:'#33413B',fontVariant:['tabular-nums']}}>
    {format(nutrients[metric])}
   </Text>
  </View>)}
 </View>;
}
