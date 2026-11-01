import {View,Text} from 'react-native';
import {ChevronDown} from 'lucide-react-native';
import {Button,Host,Menu,RNHostView,Toggle} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,frame,menuActionDismissBehavior,menuIndicator,menuStyle} from '@expo/ui/swift-ui/modifiers';
import type {Meal} from '../domain/types';
import {colors,fixedModalCardSurface,radii,spacing} from './tokens';

type Props={selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};

/** Shared field-shaped LABEL, native SwiftUI Menu and native option rows.
 * Copy Toggles remain open while selected; Move Buttons choose one and dismiss.
 * The parent sheet alone owns state and its exactly-once submission gate.
 */
export function NativeDestinationMealPicker({selectedTitle,selectedMeals,options,multiple,onSelect}:Props){
 return <Host style={{width:'100%',height:47}} testID="native-destination-meal-host">
  <Menu label={<RNHostView matchContents={{horizontal:false,vertical:true}}>
   <View pointerEvents="none" accessible={false}
    style={{...fixedModalCardSurface,borderRadius:radii.field,height:47,width:'100%',
     paddingHorizontal:spacing.md,flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
    <Text numberOfLines={1} style={{flex:1,fontSize:14.5,fontWeight:'500',color:colors.ink}}>
     {selectedTitle}
    </Text>
    {multiple&&selectedMeals.length>1&&
     <Text style={{fontSize:12,color:colors.muted}}>{selectedMeals.length} selected</Text>}
    <ChevronDown size={19} color={colors.muted}/>
   </View>
  </RNHostView>}
   modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({minHeight:47,maxWidth:1000}),
    accessibilityLabel(multiple?'Choose destination meals':'Choose destination meal')]}>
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
