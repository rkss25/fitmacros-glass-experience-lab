import React from 'react';
import {Animated,Pressable,type ViewStyle} from 'react-native';
import {useAppearance} from './appearance';
import {mattePaint,type MatteKind,type MatteSurface,type MatteFeedback} from './tokens';
import {useMattePress} from './useMattePress';
export type {MatteKind,MatteSurface,MatteFeedback} from './tokens';

/** Resting material does not imply pressed fill: feedback is opt-in only.
 * Neither glass nor static/selection/navigation controls inherit matte feedback. */
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 kind?:MatteKind;surface?:MatteSurface;
 /** No pressed fill by default. */
 feedback?:MatteFeedback;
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
 disabled=false,testID,immediate=false,indicatorSize,selectionTone='neutral',feedback='none',
 accessibilityRole='button',accessibilityState}:Props){
 useAppearance();
 const isSelected=accessibilityState?.selected??accessibilityState?.checked??false;
 const {rest,pressed}=mattePaint(kind,surface,isSelected,selectionTone,feedback);
 // Menu options are touch-driven. Their command/selection must not wait for
 // multiple queued timers or be painted beneath a changing selected state.
 const touchOnly=feedback==='darken'&&(kind==='selection'||
  (kind==='row'&&(surface==='floating'||surface==='modal-card')));
 const {color,trigger,release,runAction}=useMattePress(touchOnly?0:150,rest,pressed);
 return <AnimatedPressable testID={testID} accessibilityRole={accessibilityRole}
  accessibilityLabel={label} accessibilityState={{...accessibilityState,disabled}}
  disabled={disabled} onPressIn={feedback==='none'?undefined:trigger}
  onPressOut={feedback==='none'?undefined:release}
  onPress={()=>touchOnly||immediate||feedback==='none'?onPress():runAction(onPress)}
  style={[style,{backgroundColor:indicatorSize?'transparent':color},disabled&&{opacity:.42}]}>
  {indicatorSize!==undefined&&<Animated.View pointerEvents="none"
   style={{position:'absolute',top:'50%',left:'50%',width:indicatorSize,height:indicatorSize,
    marginTop:-indicatorSize/2,marginLeft:-indicatorSize/2,borderRadius:indicatorSize/2,
    backgroundColor:color}}/>}
  {children}
 </AnimatedPressable>;
}
