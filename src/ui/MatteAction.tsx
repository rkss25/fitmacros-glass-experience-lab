import React from 'react';
import {Animated,Platform,Pressable,type ViewStyle,type PressableProps} from 'react-native';
import {useAppearance} from './appearance';
import {mattePaint,radii,type MatteKind,type MatteSurface,type MatteFeedback} from './tokens';
import {useMattePress,type MattePressMode} from './useMattePress';
import {ContextualMenuSurface} from './ContextualMenu';
export type {MatteKind,MatteSurface,MatteFeedback} from './tokens';

/** Resting material does not imply pressed fill: feedback is opt-in only.
 * Neither glass nor static/selection/navigation controls inherit matte feedback. */
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 kind?:MatteKind;surface?:MatteSurface;
 /** No pressed fill by default. */
 feedback?:MatteFeedback;
 /** 'tap' gives immediate transient feedback; 'selection' follows selected state. */
 pressMode?:MattePressMode;
 style?:ViewStyle;disabled?:boolean;testID?:string;immediate?:boolean;hitSlop?:PressableProps['hitSlop'];
 /** The parent owns corners; grouped rows paint a stable-base pressed opacity. */
 grouped?:boolean;
 /** Reuse menu-style inset feedback on other rows where approved. */
 insetPress?:boolean;
 /** A date cell keeps the full hitbox; only one centered circle owns the fill. */
 indicatorSize?:number;
 /** Reserved for the authorized green date-picker selection exception. */
 selectionTone?:'neutral'|'accent';
 accessibilityRole?:'button'|'radio';
 accessibilityState?:{selected?:boolean;checked?:boolean;disabled?:boolean;expanded?:boolean};
};
const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
/** Ordinary grouped rows share this full-row press plane, including native-hosted manager rows. */
export function GroupedPressHighlight({opacity,color}:{opacity:Animated.Value;color:string}){
 return <Animated.View pointerEvents="none" testID="grouped-press-overlay"
  style={{position:'absolute',top:0,bottom:0,left:0,right:0,backgroundColor:color,opacity}}/>;
}
/** Shared inset press plane reserved for contextual menu commands. */
export function InsetPressHighlight({opacity,color}:{opacity:Animated.Value;color:string}){
 return <Animated.View pointerEvents="none" style={{position:'absolute',
  top:3,bottom:3,left:radii.floatingInset,right:radii.floatingInset,
  borderRadius:999,backgroundColor:color,opacity}}/>;
}
export function MatteAction({label,onPress,children,kind='row',surface='content',style,
 disabled=false,testID,immediate=false,hitSlop,grouped=false,insetPress=false,indicatorSize,selectionTone='neutral',feedback='none',pressMode='tap',
 accessibilityRole='button',accessibilityState}:Props){
 useAppearance();
 const isContextualMenu=React.useContext(ContextualMenuSurface);
 const isSelected=accessibilityState?.selected??accessibilityState?.checked??false;
 const {rest,pressed}=mattePaint(kind,surface,isSelected,selectionTone,feedback);
 // Selected/check state is independent from transient pressed feedback.
 // A grouped row keeps its resting base static; only one opacity plane animates.
 const tap=(kind==='text'||feedback!=='none')&&pressMode==='tap';
 const {color,tone,trigger,release,cancel,runAction}=useMattePress(150,rest,pressed,pressMode,false,tap);
 const rowOverlay=grouped&&feedback!=='none'&&indicatorSize===undefined;
 const nativeTapStyle=Platform.OS==='web'&&tap?
  ({WebkitTapHighlightColor:'transparent'} as unknown as ViewStyle):undefined;
 return <AnimatedPressable testID={testID} accessibilityRole={accessibilityRole}
  accessibilityLabel={label} accessibilityState={{...accessibilityState,disabled}}
  disabled={disabled} hitSlop={hitSlop} onPressIn={tap?trigger:undefined}
  onPressOut={tap?release:undefined} onTouchCancel={tap?cancel:undefined}
  onPress={()=>{
   // Clear transient grouped row paint before a route/sheet can freeze its
   // outgoing RN scene. Selection state and manager reorder feedback are separate.
   if(grouped&&kind==='row'&&tap){cancel();onPress();return;}
   if(immediate||!tap)onPress();else runAction(onPress);
  }}
  style={[!grouped&&kind==='row'&&feedback==='darken'?{borderRadius:radii.field,overflow:'hidden'}:null,
   !grouped&&(kind==='row'||kind==='selection')&&surface==='floating'&&indicatorSize===undefined?
    {borderRadius:radii.floatingOption}:null,
   style,grouped&&{borderRadius:0,overflow:'hidden'},
   {backgroundColor:indicatorSize?'transparent':rowOverlay?rest:color},
   nativeTapStyle,
   // Shared text action feedback is a brief foreground fade, never fill.
   kind==='text'?{opacity:tone.interpolate({
    inputRange:[0,1],outputRange:[1,.68]
   })}:undefined,
   disabled&&{opacity:.42}]}>
  {rowOverlay&&(isContextualMenu||insetPress?
   <InsetPressHighlight opacity={tone} color={pressed}/>:
<GroupedPressHighlight opacity={tone} color={pressed}/>)}
  {indicatorSize!==undefined&&<Animated.View pointerEvents="none"
   style={{position:'absolute',top:'50%',left:'50%',width:indicatorSize,height:indicatorSize,
    marginTop:-indicatorSize/2,marginLeft:-indicatorSize/2,borderRadius:indicatorSize/2,
    backgroundColor:color}}/>}
  {children}
 </AnimatedPressable>;
}
