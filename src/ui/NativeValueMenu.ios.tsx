import {useWindowDimensions} from 'react-native';
import {HStack,Host,Image,Menu,Picker,Spacer,Text as SwiftText,Toggle} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,font,frame,menuActionDismissBehavior,menuIndicator,menuStyle,pickerStyle,tag,foregroundColor} from '@expo/ui/swift-ui/modifiers';
import {colors,spacing,controlSizes} from './tokens';

export type NativeValueOption<T extends string>={value:T;label:string};
type Props<T extends string>={
 valueLabel:string;fieldLabel?:string;fieldContentWidth?:number;
 selected:readonly T[];options:readonly NativeValueOption<T>[];
 multiple?:boolean;onSelect:(value:T,nextSelected:boolean)=>void;accessibilityName:string;
};
/** One native field trigger: Picker owns exclusive single-select semantics,
 * while Menu + Toggle owns multiple selections. A shared HStack keeps label/value aligned.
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
 // Both field and native trigger share the same inner bounds: the SwiftUI
 // HStack, Picker and Menu align to the 54pt outlined field's inner height.
 // Do not float a shorter native Host at the top of a larger RN wrapper.
 const fieldHeight=fullRow?controlSizes.field-2:controlSizes.icon;
 const trigger=<HStack spacing={8} modifiers={[frame({width:contentWidth,height:fieldHeight,alignment:'center'})]}>
    {fieldLabel?<SwiftText modifiers={[font({textStyle:'subheadline',weight:'medium'}),foregroundColor(colors.ink)]}>{fieldLabel}</SwiftText>:null}
    {fieldLabel?<Spacer/>:null}
    <SwiftText modifiers={[font({textStyle:'subheadline',weight:'regular'}),
     foregroundColor(valueLabel==='Select meals'?colors.muted:colors.ink)]}>{valueLabel}</SwiftText>
    <Image systemName="chevron.up.chevron.down" size={14} color={colors.muted}/>
   </HStack>;
 return <Host style={{width:contentWidth,height:fieldHeight}} testID="native-value-menu-host">
  {multiple?<Menu label={trigger}
   modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({width:contentWidth,height:fieldHeight}),accessibilityLabel(accessibilityName)]}>
   {options.map(option=><Toggle key={option.value} label={option.label}
    isOn={selected.includes(option.value)}
    onIsOnChange={nextSelected=>onSelect(option.value,nextSelected)}
    modifiers={[menuActionDismissBehavior('disabled')]}/>)}
  </Menu>:<Picker label={trigger} selection={selected[0]}
   onSelectionChange={next=>onSelect(next as T,true)}
   modifiers={[pickerStyle('menu'),buttonStyle('plain'),menuIndicator('hidden'),
    frame({width:contentWidth,height:fieldHeight}),accessibilityLabel(accessibilityName)]}>
   {options.map(option=><SwiftText key={option.value} modifiers={[tag(option.value)]}>
    {option.label}
   </SwiftText>)}
  </Picker>}
 </Host>;
}
