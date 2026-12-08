import React from 'react';
import {View} from 'react-native';
import type {Food,NutrientKey,LogEntry} from '../domain/types';
import {defaultLogAmount,foodMeasureUnit,measuredToGrams,entryPortionDraft,parsePortion} from '../domain/servingAmount';
import {catalogResultQualifier} from '../domain/catalogReference';
import {loggedMeasureUnit} from '../domain/confirmationDraft';
import {useAppearance} from './appearance';
import {FoodEntryContent} from './FoodEntryContent';

export type FoodResultPresentation='browse'|'choose'|'compact';
type Props={food:Food;nutrients:Partial<Record<NutrientKey,number|null>>;
 presentation:FoodResultPresentation;loggedEntry?:LogEntry};
/** One food row across all search and history result presentations. */
export function FoodResultContent({food,nutrients,loggedEntry}:Props){
 useAppearance();
 const unit=loggedEntry?loggedMeasureUnit(loggedEntry):foodMeasureUnit(food);
 const density=loggedEntry?.gramsPerMl??food.gramsPerMl;
 const grams=loggedEntry?.grams??measuredToGrams(defaultLogAmount(food),unit,density);
 const serving=loggedEntry?parsePortion(entryPortionDraft(loggedEntry,unit).serving):1;
 // Historical results must not imply that a current catalog qualifier was
 // captured at the time of logging. Empty line remains reserved.
 const qualifier=loggedEntry?'':catalogResultQualifier(food)??'';
 return <View style={{flex:1,minWidth:0}}>
  <FoodEntryContent name={loggedEntry?.foodName??food.name} grams={grams}
   serving={serving} measureUnit={unit} gramsPerMl={density}
   nutrients={loggedEntry?.nutrients??nutrients} resultDetail={qualifier}/>
 </View>;
}
