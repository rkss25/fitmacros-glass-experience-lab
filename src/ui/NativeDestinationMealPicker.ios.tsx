import {Host,Popover,Button,RNHostView} from '@expo/ui/swift-ui';
import {buttonStyle,frame} from '@expo/ui/swift-ui/modifiers';
import {Text,View} from 'react-native';
import {Check} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {MatteAction} from './MatteAction';
import {colors,radii,spacing} from './tokens';

type Props={visible:boolean;open:boolean;onOpenChange:(open:boolean)=>void;
 selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};

/** SwiftUI popover from the actual destination-field trigger.
 * RNHostView preserves Copy's multi-select rows; Move remains single-select.
 * Popover owns the system transition and tap-outside dismissal.
 */
export function NativeDestinationMealPicker({visible,open,onOpenChange,
 selectedTitle,selectedMeals,options,multiple,onSelect}:Props){
 return <Host style={{width:'100%',height:47}} testID="native-destination-meal-host">
  <Popover isPresented={visible&&open} onIsPresentedChange={onOpenChange}
   attachmentAnchor="bottom" arrowEdge="top">
   <Popover.Trigger>
    <Button label={selectedTitle} systemImage="chevron.down"
     onPress={()=>onOpenChange(true)}
     modifiers={[buttonStyle('bordered'),frame({minHeight:47,maxWidth:1000,alignment:'leading'})]}/>
   </Popover.Trigger>
   <Popover.Content>
    <RNHostView matchContents>
     <View testID="destination-meal-native-popover" style={{width:260,padding:8,gap:2}}>
      {options.map(value=>{
       const selected=selectedMeals.includes(value);
       return <MatteAction kind="selection" surface="floating" feedback="darken" pressMode={multiple?'selection':'tap'}
        key={value} testID={'destination-meal-'+value}
        accessibilityRole="button" label={'Choose destination '+value}
        accessibilityState={{selected}} onPress={()=>onSelect(value)}
        style={{minHeight:46,borderRadius:radii.floatingOption,paddingHorizontal:spacing.sm,
         flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
        <Text style={{fontSize:14.5,fontWeight:selected?'600':'400',color:colors.ink,flex:1}}>{value}</Text>
        {selected&&<Check size={18} color={colors.accent}/>}
       </MatteAction>;
      })}
     </View>
    </RNHostView>
   </Popover.Content>
  </Popover>
 </Host>;
}
