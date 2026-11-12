import {useWindowDimensions} from 'react-native';
import {HStack,Host,Image,Menu,Spacer,Text as SwiftText,Toggle} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,font,frame,menuActionDismissBehavior,menuIndicator,menuStyle,foregroundColor} from '@expo/ui/swift-ui/modifiers';
import {colors,spacing} from './tokens';

export type NativeValueOption<T extends string>={value:T;label:string};
type Props<T extends string>={
 valueLabel:string;fieldLabel?:string;fieldContentWidth?:number;
 selected:readonly T[];options:readonly NativeValueOption<T>[];
 multiple?:boolean;onSelect:(value:T,nextSelected:boolean)=>void;accessibilityName:string;
};
/** One native Menu owns the whole semantic field row when fieldLabel is set.
 * Avoid mixing a separately laid out RN label with a floating SwiftUI value
 * trigger: one HStack lays out label/value/chevron on the same baseline.
 */
export function NativeValueMenu<T extends string>({valueLabel,fieldLabel,fieldContentWidth,selected,options,
 multiple=false,onSelect,accessibilityName}:Props<T>){
 const {width}=useWindowDimensions();
 const fullRow=Boolean(fieldLabel);
 // Size the complete field from its actual modal container, not the window.
 const contentWidth=fullRow?(fieldContentWidth??Math.max(210,width-2*spacing.screen-2*spacing.md)):
  Math.min(178,Math.max(125,width-160));
 const fieldHeight=fullRow?54:44;
 return <Host style={{width:fullRow?'100%':contentWidth,height:fieldHeight}} testID="native-value-menu-host">
  <Menu label={<HStack spacing={8} modifiers={[frame({width:contentWidth,height:fieldHeight})]}>
    {fieldLabel?<SwiftText modifiers={[font({textStyle:'body',weight:'regular'}),foregroundColor(colors.ink)]}>{fieldLabel}</SwiftText>:null}
    {fieldLabel?<Spacer/>:null}
    <SwiftText modifiers={[font({textStyle:'subheadline',weight:'regular'}),
     foregroundColor(valueLabel==='Select meals'?colors.muted:colors.ink)]}>{valueLabel}</SwiftText>
    <Image systemName="chevron.up.chevron.down" size={14} color={colors.muted}/>
   </HStack>}
   modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({width:contentWidth,height:fieldHeight}),accessibilityLabel(accessibilityName)]}>
   {options.map(option=><Toggle key={option.value} label={option.label}
    isOn={selected.includes(option.value)}
    onIsOnChange={nextSelected=>onSelect(option.value,nextSelected)}
    modifiers={[menuActionDismissBehavior(multiple?'disabled':'enabled')]}/>)}
  </Menu>
 </Host>;
}
