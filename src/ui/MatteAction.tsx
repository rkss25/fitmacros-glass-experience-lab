import React from 'react';
import {Animated,Pressable,type ViewStyle} from 'react-native';
import {useAppearance} from './appearance';
import {cardFill,colors,flatSelectionColor,pressOverlayFill} from './tokens';
import {useMattePress} from './useMattePress';

/** Ordinary non-glass actions. Resting material is unchanged; only touch changes its fill.
 * Selection is a quiet, persistent neutral surface. Do not use for moving navigation or glass. */
export type MatteKind='selection'|'row'|'card';
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;kind?:MatteKind;
 style?:ViewStyle;disabled?:boolean;testID?:string;
 accessibilityRole?:'button'|'radio';
 accessibilityState?:{selected?:boolean;checked?:boolean;disabled?:boolean;expanded?:boolean};
};
const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
export function MatteAction({label,onPress,children,kind='row',style,disabled=false,testID,
 accessibilityRole='button',accessibilityState}:Props){
 useAppearance();
 const rest=kind==='selection'?flatSelectionColor:kind==='card'?cardFill:'transparent';
 const pressed=kind==='selection'?colors.selectionPressed:
  kind==='card'?colors.cardPressed:pressOverlayFill;
 const {color,trigger,release,runAction}=useMattePress(150,rest,pressed);
 return <AnimatedPressable testID={testID} accessibilityRole={accessibilityRole}
  accessibilityLabel={label} accessibilityState={{...accessibilityState,disabled}}
  disabled={disabled} onPressIn={trigger} onPressOut={release}
  onPress={()=>runAction(onPress)}
  style={[style,{backgroundColor:color},disabled&&{opacity:.42}]}>
  {children}
 </AnimatedPressable>;
}
