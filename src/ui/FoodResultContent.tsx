import React from 'react';
import {Text,View} from 'react-native';
import type {Food,NutrientKey} from '../domain/types';
import {defaultLogAmount,foodMeasureUnit} from '../domain/servingAmount';
import {useAppearance} from './appearance';
import {NutrientStrip} from './NutrientIcons';
import {colors} from './tokens';

/** Shared result body. Parent retains geometry, tap lifecycle, navigation and trailing icon. */
export type FoodResultPresentation='browse'|'choose'|'compact';
type Props={food:Food;nutrients:Partial<Record<NutrientKey,number|null>>;presentation:FoodResultPresentation};
export function FoodResultContent({food,nutrients,presentation}:Props){
 const {isDark}=useAppearance();
 const compact=presentation==='compact';
 const gap=presentation==='browse'?6:presentation==='choose'?5:4;
 // Light-mode values are the existing accepted artwork, not a restyle.
 const titleInk=isDark?colors.ink:'#25332B';
 const subtitleInk=isDark?colors.muted:presentation==='browse'?'#89958E':'#89968E';
 return <View style={compact?{gap}:{flex:1,gap}}>
  <Text numberOfLines={compact?1:2} style={{
   fontSize:compact?14:15,fontWeight:compact?'400':'600',color:compact?colors.ink:titleInk
  }}>{food.name}</Text>
  {!compact&&<Text numberOfLines={1} style={{fontSize:12,color:subtitleInk}}>
   {presentation==='choose'&&food.curated?'fitmacros · ':''}{food.subtitle}
  </Text>}
  {food.curated&&presentation!=='browse'&&<Text style={{fontSize:11,color:colors.muted}}>
   {compact?'Raw · Default ':'Default '}{defaultLogAmount(food)} {foodMeasureUnit(food)}
  </Text>}
  <NutrientStrip nutrients={nutrients} compact/>
 </View>;
}
