import {Button,Host,Menu,Toggle} from '@expo/ui/swift-ui';
import {buttonStyle,frame,menuActionDismissBehavior} from '@expo/ui/swift-ui/modifiers';
import type {Meal} from '../domain/types';

type Props={selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};

/** A true native SwiftUI Menu like the header actions, not a custom overlay hosting
 * React Native rows. Copy uses native Toggle checkmarks with no per-tap dismiss;
 * Move uses ordinary single-action Buttons that dismiss automatically.
 */
export function NativeDestinationMealPicker({selectedTitle,selectedMeals,options,multiple,onSelect}:Props){
 return <Host style={{width:'100%',height:47}} testID="native-destination-meal-host">
  <Menu label={selectedTitle} modifiers={[buttonStyle('bordered'),frame({minHeight:47,maxWidth:1000})]}>
   {options.map(meal=>multiple?
    <Toggle key={meal} label={meal} isOn={selectedMeals.includes(meal)}
     onIsOnChange={()=>onSelect(meal)}
     modifiers={[menuActionDismissBehavior('disabled')]}/>:
    <Button key={meal} label={meal}
     systemImage={selectedMeals.includes(meal)?'checkmark':undefined}
     onPress={()=>onSelect(meal)}/>)}
  </Menu>
 </Host>;
}
