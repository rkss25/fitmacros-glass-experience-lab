import {useWindowDimensions} from 'react-native';
import {HStack,Host,Image,Menu,Text as SwiftText,Toggle} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,font,frame,menuActionDismissBehavior,menuIndicator,menuStyle} from '@expo/ui/swift-ui/modifiers';
import {colors} from './tokens';

export type NativeValueOption<T extends string>={value:T;label:string};
type Props<T extends string>={
 valueLabel:string;selected:readonly T[];options:readonly NativeValueOption<T>[];
 multiple?:boolean;onSelect:(value:T,nextSelected:boolean)=>void;accessibilityName:string;
};
/** Apple-native Menu Toggle rows use the system's compact checked state.
 * Never draw a leading checkmark SF Symbol as an oversized Button image.
 * Single and multi share identical rows; only dismissal differs.
 * The trigger's text has a fixed frame so its anchor cannot move when
 * the selection count changes.
 */
export function NativeValueMenu<T extends string>({valueLabel,selected,options,
 multiple=false,onSelect,accessibilityName}:Props<T>){
 const {width}=useWindowDimensions();
 const controlWidth=Math.min(178,Math.max(125,width-160));
 return <Host style={{width:controlWidth,height:44}} testID="native-value-menu-host">
  <Menu label={<HStack spacing={6}>
    <SwiftText modifiers={[frame({width:controlWidth-34,height:44,alignment:'trailing'}),
     font({textStyle:'subheadline',weight:'medium'})]}>{valueLabel}</SwiftText>
    <Image systemName="chevron.up.chevron.down" size={14} color={colors.muted}/>
   </HStack>}
   modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({width:controlWidth,height:44,alignment:'trailing'}),accessibilityLabel(accessibilityName)]}>
   {options.map(option=><Toggle key={option.value} label={option.label}
    isOn={selected.includes(option.value)}
    onIsOnChange={nextSelected=>onSelect(option.value,nextSelected)}
    modifiers={[menuActionDismissBehavior(multiple?'disabled':'enabled')]}/>)}
  </Menu>
 </Host>;
}
