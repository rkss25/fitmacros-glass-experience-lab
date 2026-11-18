import React from 'react';
import {Text,View} from 'react-native';
import type {Food,NutrientKey,LogEntry} from '../domain/types';
import {defaultLogAmount,foodMeasureUnit} from '../domain/servingAmount';
import {useAppearance} from './appearance';
import {NutrientStrip} from './NutrientIcons';
import {FoodEntryContent} from './FoodEntryContent';
import {measuredToGrams} from '../domain/servingAmount';
import {colors} from './tokens';

/** Shared result body. Parent retains geometry, tap lifecycle, navigation and trailing icon. */
export type FoodResultPresentation='browse'|'choose'|'compact';
type Props={food:Food;nutrients:Partial<Record<NutrientKey,number|null>>;
 presentation:FoodResultPresentation;loggedEntry?:LogEntry};
export function FoodResultContent({food,nutrients,presentation,loggedEntry}:Props){
 useAppearance();
 const compact=presentation==='compact';
 if(compact)return <FoodEntryContent name={loggedEntry?.foodName??food.name}
  grams={loggedEntry?.grams??measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl)}
  measureUnit={loggedEntry?.measureUnit??foodMeasureUnit(food)}
  gramsPerMl={loggedEntry?.gramsPerMl??food.gramsPerMl}
  nutrients={loggedEntry?.nutrients??nutrients}/>;
 const gap=presentation==='browse'?6:presentation==='choose'?5:4;
 // One semantic food-name role across browsing and selecting; only density changes.
 const titleInk=colors.ink;
 const subtitleInk=colors.muted;
 return <View style={compact?{gap}:{flex:1,gap}}>
  <Text numberOfLines={compact?1:2} style={{
   fontSize:compact?14:15,fontWeight:'500',color:titleInk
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
