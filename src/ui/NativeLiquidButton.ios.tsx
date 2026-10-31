import React,{useCallback,useRef} from 'react';
import {View} from 'react-native';
import {Button,Host,RNHostView} from '@expo/ui/swift-ui';
import {
 accessibilityHint,accessibilityLabel,buttonBorderShape,buttonStyle,controlSize,
 disabled as nativeDisabled,onLongPressGesture,tint
} from '@expo/ui/swift-ui/modifiers';
import {colors} from './tokens';

type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 size?:number;accent?:boolean;disabled?:boolean;testID?:string;
 suppressLongPress?:boolean;
};

/** The iOS 26 native SwiftUI .glass/.glassProminent Button is the ONLY
 * owner of press deformation and spring settling for these circle actions.
 * RNHostView keeps the exact app glyph; no JS scale, Animated.spring or
 * hand-created optical layer is involved. Requires Xcode 26 native build.
 */
export function NativeLiquidButton({label,onPress,children,size=44,accent=false,disabled=false,
 testID,suppressLongPress=false}:Props){
 const longPressedAt=useRef(0);
 const onNativeAction=()=>{
  // SwiftUI's gesture and Button action may both fire on a long hold.
  // Ignore a trailing activation; no haptic/visual animation is fabricated.
  const held=longPressedAt.current>0&&Date.now()-longPressedAt.current<800;
  longPressedAt.current=0;
  if(!held&&!disabled)onPress();
 };
 const markLongPressed=useCallback(()=>{longPressedAt.current=Date.now();},[]);
 const iconSize=size>=60?30:23;
 return <View testID={testID} accessibilityElementsHidden={false}
  style={{width:size,height:size,justifyContent:'center',alignItems:'center'}}>
  <Host style={{width:size,height:size}}>
   <Button onPress={onNativeAction}
    modifiers={[
     buttonStyle(accent?'glassProminent':'glass'),
     buttonBorderShape('circle'),
     controlSize(size>=60?'extraLarge':'regular'),
     accessibilityLabel(label),
     ...(suppressLongPress?[accessibilityHint('Hold without activating'),onLongPressGesture(markLongPressed,0.32)]:[]),
     ...(accent?[tint(colors.accent)]:[]),
     ...(disabled?[nativeDisabled(true)]:[])
    ]}>
    <RNHostView matchContents>
     <View pointerEvents="none" accessible={false} accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{width:iconSize,height:iconSize,alignItems:'center',justifyContent:'center'}}>
      {children}
     </View>
    </RNHostView>
   </Button>
  </Host>
 </View>;
}
