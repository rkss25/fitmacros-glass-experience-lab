import React from 'react';
import {Animated,Pressable,type ViewStyle} from 'react-native';
import {usePressPop} from './usePressPop';

/** One motion owner for flat glyph actions, including anchored controls. */
export function useFlatIconMotion(){
 const press=usePressPop({minimumMs:145,nativeGrowth:true,queueActions:true});
 const glyphScale=press.scale.interpolate({inputRange:[1,1.025],outputRange:[1,1.04],extrapolate:'clamp'});
 return {...press,glyphScale};
}

/** Flat icon: grow its own glyph without painting its parent surface. */
export function FlatIconAction({label,onPress,children,disabled=false,style,testID,immediate=false,accessibilityState}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 disabled?:boolean;style?:ViewStyle;testID?:string;immediate?:boolean;
 accessibilityState?:{disabled?:boolean;selected?:boolean;expanded?:boolean};
}){
 const {glyphScale,trigger,release,cancel,runAction}=useFlatIconMotion();
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityState={{...accessibilityState,disabled}} disabled={disabled}
  onPressIn={trigger} onPressOut={release} onTouchCancel={cancel}
  onPress={()=>immediate?onPress():runAction(onPress)}
  style={[{minWidth:typeof style?.width==='number'?style.width:44,minHeight:44,alignItems:'center',justifyContent:'center'},style]}>
  <Animated.View pointerEvents="none" style={{alignItems:'center',justifyContent:'center',
   transform:[{scale:glyphScale}]}}>{children}</Animated.View>
 </Pressable>;
}
