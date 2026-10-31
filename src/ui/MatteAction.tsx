import React from 'react';
import {Animated,Platform,Pressable,type ViewStyle} from 'react-native';
import {useAppearance} from './appearance';
import {mattePaint,radii,type MatteKind,type MatteSurface,type MatteFeedback} from './tokens';
import {useMattePress,type MattePressMode} from './useMattePress';
export type {MatteKind,MatteSurface,MatteFeedback} from './tokens';

/** Resting material does not imply pressed fill: feedback is opt-in only.
 * Neither glass nor static/selection/navigation controls inherit matte feedback. */
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 kind?:MatteKind;surface?:MatteSurface;
 /** No pressed fill by default. */
 feedback?:MatteFeedback;
 /** 'tap' delays dismissal for the shared 150ms press; 'selection' persists while selected. */
 pressMode?:MattePressMode;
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
 disabled=false,testID,immediate=false,indicatorSize,selectionTone='neutral',feedback='none',pressMode='tap',
 accessibilityRole='button',accessibilityState}:Props){
 useAppearance();
 const isSelected=accessibilityState?.selected??accessibilityState?.checked??false;
 const {rest,pressed}=mattePaint(kind,surface,isSelected,selectionTone,feedback);
 // One shared owner. A selected option paints the SAME material as a tap.
 // Persistent choices have no release timer; dismissing choices use tap mode.
 const selectedFill=feedback!=='none'&&kind==='selection'&&isSelected;
 const {color,trigger,release,cancel,runAction}=useMattePress(150,rest,pressed,pressMode,selectedFill);
 const tap=feedback!=='none'&&pressMode==='tap';
 const nativeTapStyle=Platform.OS==='web'&&feedback!=='none'?
  ({WebkitTapHighlightColor:'transparent'} as unknown as ViewStyle):undefined;
 return <AnimatedPressable testID={testID} accessibilityRole={accessibilityRole}
  accessibilityLabel={label} accessibilityState={{...accessibilityState,disabled}}
  disabled={disabled} onPressIn={tap?trigger:undefined}
  onPressOut={tap?release:undefined} onTouchCancel={tap?cancel:undefined}
  onPress={()=>immediate||!tap?onPress():runAction(onPress)}
  style={[kind==='row'&&feedback==='darken'?{borderRadius:radii.field,overflow:'hidden'}:null,
   (kind==='row'||kind==='selection')&&surface==='floating'&&indicatorSize===undefined?
    {borderRadius:radii.floatingOption}:null,
   style,{backgroundColor:indicatorSize?'transparent':color},nativeTapStyle,disabled&&{opacity:.42}]}>
  {indicatorSize!==undefined&&<Animated.View pointerEvents="none"
   style={{position:'absolute',top:'50%',left:'50%',width:indicatorSize,height:indicatorSize,
    marginTop:-indicatorSize/2,marginLeft:-indicatorSize/2,borderRadius:indicatorSize/2,
    backgroundColor:color}}/>}
  {children}
 </AnimatedPressable>;
}
