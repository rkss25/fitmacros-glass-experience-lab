import type {Meal} from '../domain/types';
import {NativeValueMenu} from './NativeValueMenu';

type Props={selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};

/** Destination uses the same native selection-menu primitive as form fields;
 * only its multi-meal selection semantics differ from single-select menus.
 */
export function NativeDestinationMealPicker({selectedTitle,selectedMeals,options,
 multiple,onSelect}:Props){
 return <NativeValueMenu valueLabel={selectedTitle} selected={selectedMeals}
  options={options.map(value=>({value,label:value}))} multiple={multiple}
  onSelect={onSelect}
  accessibilityName={multiple?'Select destination meals':'Select destination meal'}/>;
}
