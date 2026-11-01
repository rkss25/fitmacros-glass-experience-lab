import {View,Text} from 'react-native';
import {ChevronsUpDown} from 'lucide-react-native';
import {Button,Host,Menu,RNHostView,Toggle} from '@expo/ui/swift-ui';
import {
 accessibilityLabel,buttonStyle,frame,menuActionDismissBehavior,menuIndicator,menuStyle
} from '@expo/ui/swift-ui/modifiers';
import type {Meal} from '../domain/types';
import {colors} from './tokens';

type Props={selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};

/** A compact trailing system Menu. Only the value + up/down glyph is a
 * trigger; the static "Destination" caption belongs to the parent row.
 * SwiftUI owns menu interaction/animation, not an RN Popover.
 */
export function NativeDestinationMealPicker({selectedTitle,selectedMeals,options,multiple,onSelect}:Props){
 return <Host style={{width:178,height:44}} testID="native-destination-meal-host">
  <Menu label={<RNHostView matchContents={{horizontal:false,vertical:true}}>
   <View pointerEvents="none" accessible={false}
    style={{width:178,height:44,flexDirection:'row',alignItems:'center',
     justifyContent:'flex-end',gap:8}}>
    <Text numberOfLines={1} style={{flexShrink:1,fontSize:15.5,
     fontWeight:'500',color:colors.ink}}>{selectedTitle}</Text>
    <ChevronsUpDown size={17} color={colors.muted}/>
   </View>
  </RNHostView>}
   modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({width:178,height:44}),
    accessibilityLabel(multiple?'Select destination meals':'Select destination meal')]}>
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
