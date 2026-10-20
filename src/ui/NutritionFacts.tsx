import React from 'react';
import {Text,View} from 'react-native';
import {nutrientKeys,type NutrientKey,type Nutrients} from '../domain/types';
import {colors} from './tokens';
const groups:[string,number,number][]=[
 ['Core nutrition',0,4],['Carbohydrate details',4,9],['Fat details',9,14],
 ['Other',14,17],['Vitamins',17,28],['Minerals',28,37]
];
const names:Partial<Record<NutrientKey,string>>={
 calories:'Calories',total_fat:'Total fat',total_sugars:'Total sugars',added_sugars:'Added sugars',
 net_carbs:'Net carbs',sugar_alcohols:'Sugar alcohols',
 vitamin_b1:'Vitamin B1 (Thiamin)',vitamin_b2:'Vitamin B2 (Riboflavin)',
 vitamin_b3:'Vitamin B3 (Niacin)',vitamin_b6:'Vitamin B6',
 vitamin_b9:'Vitamin B9 (Folate)',vitamin_b12:'Vitamin B12'
};
function unit(key:NutrientKey){
 if(key==='calories')return 'kcal';if(key==='water')return 'mL';
 if(['cholesterol','caffeine','vitamin_c','vitamin_e','vitamin_b1','vitamin_b2',
 'vitamin_b3','vitamin_b6','calcium','iron','magnesium','potassium','sodium','zinc',
 'phosphorus','copper'].includes(key))return 'mg';
 if(['vitamin_a','vitamin_d','vitamin_k','vitamin_b9','vitamin_b12','selenium'].includes(key))return 'µg';
 return 'g';
}
export function NutritionFacts({nutrients,source}:{nutrients:Nutrients;source:string}){
 return <View style={{gap:20,marginTop:4}}>
 <Text style={{fontSize:12,lineHeight:19,color:colors.muted}}>
  All 37 nutrients · — indicates value not reported, not zero. Source: {source}
 </Text>
 {groups.map(([title,first,last])=><View key={title} style={{gap:4}}>
  <Text style={{fontSize:15,fontWeight:'700',color:colors.ink,marginBottom:4}}>{title}</Text>
  {nutrientKeys.slice(first,last).map(key=><View key={key} style={{
   minHeight:36,paddingVertical:5,flexDirection:'row',alignItems:'center',
   justifyContent:'space-between',gap:12,borderBottomWidth:1,borderBottomColor:colors.line}}>
   <Text style={{fontSize:13,color:colors.muted,flexShrink:1}}>
    {names[key]??key.replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}
   </Text>
   <Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>
    {nutrients[key]===null?'—':nutrients[key]?.toLocaleString(undefined,{maximumFractionDigits:2})+' '+unit(key)}
   </Text>
  </View>)}
 </View>)}
 </View>;
}
