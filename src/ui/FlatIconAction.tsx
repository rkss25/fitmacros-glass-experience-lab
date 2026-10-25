import React from 'react';
import {Animated,Pressable,type ViewStyle} from 'react-native';
import {usePressPop} from './usePressPop';

/** Flat icon: grow its own glyph without painting its parent surface. */
export function FlatIconAction({label,onPress,children,disabled=false,style,testID,immediate=false,accessibilityState}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 disabled?:boolean;style?:ViewStyle;testID?:string;immediate?:boolean;
 accessibilityState?:{disabled?:boolean;selected?:boolean;expanded?:boolean};
}){
 const {scale,trigger,release,runAction}=usePressPop({minimumMs:145,nativeGrowth:true});
 const subtle=scale.interpolate({inputRange:[1,1.13],outputRange:[1,1.07],extrapolate:'clamp'});
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityState={{...accessibilityState,disabled}} disabled={disabled}
  onPressIn={trigger} onPressOut={release}
  onPress={()=>immediate?onPress():runAction(onPress)}
  style={[{minWidth:typeof style?.width==='number'?style.width:44,minHeight:44,alignItems:'center',justifyContent:'center'},style]}>
  <Animated.View pointerEvents="none" style={{alignItems:'center',justifyContent:'center',
   transform:[{scale:subtle}]}}>{children}</Animated.View>
 </Pressable>;
}
