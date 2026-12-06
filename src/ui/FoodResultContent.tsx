import React from 'react';
import {Text,View} from 'react-native';
import type {Food,NutrientKey,LogEntry} from '../domain/types';
import {defaultLogAmount,foodMeasureUnit,measuredToGrams,entryPortionDraft,parsePortion} from '../domain/servingAmount';
import {loggedMeasureUnit} from '../domain/confirmationDraft';
import {useAppearance} from './appearance';
import {FoodEntryContent} from './FoodEntryContent';
import {colors} from './tokens';

export type FoodResultPresentation='browse'|'choose'|'compact';
type Props={food:Food;nutrients:Partial<Record<NutrientKey,number|null>>;
 presentation:FoodResultPresentation;loggedEntry?:LogEntry};
/** One food row across all search and history result presentations. */
export function FoodResultContent({food,nutrients,presentation,loggedEntry}:Props){
 useAppearance();
 const unit=loggedEntry?loggedMeasureUnit(loggedEntry):foodMeasureUnit(food);
 const density=loggedEntry?.gramsPerMl??food.gramsPerMl;
 const grams=loggedEntry?.grams??measuredToGrams(defaultLogAmount(food),unit,density);
 const serving=loggedEntry?parsePortion(entryPortionDraft(loggedEntry,unit).serving):1;
 return <View style={{flex:1,minWidth:0}}>
  <FoodEntryContent name={loggedEntry?.foodName??food.name} grams={grams}
   serving={serving} measureUnit={unit} gramsPerMl={density}
   nutrients={loggedEntry?.nutrients??nutrients}/>
  {presentation==='browse'&&!!food.subtitle&&<Text numberOfLines={1} style={{fontSize:12,color:colors.muted}}>{food.subtitle}</Text>}
 </View>;
}
