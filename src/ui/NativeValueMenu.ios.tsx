import {useWindowDimensions} from 'react-native';
import {Button,HStack,Host,Image,Menu,Text as SwiftText} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,frame,menuActionDismissBehavior,menuIndicator,menuStyle} from '@expo/ui/swift-ui/modifiers';
import {colors} from './tokens';

export type NativeValueOption<T extends string>={value:T;label:string};
type Props<T extends string>={
 valueLabel:string;selected:readonly T[];options:readonly NativeValueOption<T>[];
 multiple?:boolean;onSelect:(value:T)=>void;accessibilityName:string;
};
/** Canonical native value menu. Single and multi use identical Button rows
 * and system checkmarks. Selection mode changes dismissal, not presentation.
 * Parent SelectionField owns the single outline card and field title.
 */
export function NativeValueMenu<T extends string>({valueLabel,selected,options,
 multiple=false,onSelect,accessibilityName}:Props<T>){
 const {width}=useWindowDimensions();
 const controlWidth=Math.min(178,Math.max(125,width-160));
 return <Host style={{width:controlWidth,height:44}} testID="native-value-menu-host">
  <Menu label={<HStack spacing={7}>
    <SwiftText>{valueLabel}</SwiftText>
    <Image systemName="chevron.up.chevron.down" size={15} color={colors.muted}/>
   </HStack>}
   modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({width:controlWidth,height:44,alignment:'trailing'}),accessibilityLabel(accessibilityName)]}>
   {options.map(option=><Button key={option.value} label={option.label}
    systemImage={selected.includes(option.value)?'checkmark':undefined}
    modifiers={[menuActionDismissBehavior(multiple?'disabled':'enabled')]}
    onPress={()=>onSelect(option.value)}/>)}
  </Menu>
 </Host>;
}
