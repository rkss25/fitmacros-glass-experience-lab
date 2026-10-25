import React from 'react';
import {Animated,Pressable,type ViewStyle} from 'react-native';
import {useAppearance} from './appearance';
import {mattePaint,type MatteKind,type MatteSurface} from './tokens';
import {useMattePress} from './useMattePress';
export type {MatteKind,MatteSurface} from './tokens';

/** One matte feedback owner: retain the exact parent material at rest, and darken
 * that material on touch. Persistent selection and touch live on ONE fill plane.
 * Never use for genuine glass, navigation glides, or camera-specific controls. */
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 kind?:MatteKind;surface?:MatteSurface;
 style?:ViewStyle;disabled?:boolean;testID?:string;immediate?:boolean;
 /** A date cell keeps the full hitbox; only one centered circle owns the fill. */
 indicatorSize?:number;
 /** Reserved for the authorized green date-picker selection exception. */
 selectionTone?:'neutral'|'accent';
 accessibilityRole?:'button'|'radio';
 accessibilityState?:{selected?:boolean;checked?:boolean;disabled?:boolean;expanded?:boolean};
};
const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
export function MatteAction({label,onPress,children,kind='row',surface='content',style,
 disabled=false,testID,immediate=false,indicatorSize,selectionTone='neutral',
 accessibilityRole='button',accessibilityState}:Props){
 useAppearance();
 const isSelected=accessibilityState?.selected??accessibilityState?.checked??true;
 const {rest,pressed}=mattePaint(kind,surface,isSelected,selectionTone);
 const {color,trigger,release,runAction}=useMattePress(150,rest,pressed);
 return <AnimatedPressable testID={testID} accessibilityRole={accessibilityRole}
  accessibilityLabel={label} accessibilityState={{...accessibilityState,disabled}}
  disabled={disabled} onPressIn={trigger} onPressOut={release}
  onPress={()=>immediate?onPress():runAction(onPress)}
  style={[style,{backgroundColor:indicatorSize?'transparent':color},disabled&&{opacity:.42}]}>
  {indicatorSize!==undefined&&<Animated.View pointerEvents="none"
   style={{position:'absolute',top:'50%',left:'50%',width:indicatorSize,height:indicatorSize,
    marginTop:-indicatorSize/2,marginLeft:-indicatorSize/2,borderRadius:indicatorSize/2,
    backgroundColor:color}}/>}
  {children}
 </AnimatedPressable>;
}
