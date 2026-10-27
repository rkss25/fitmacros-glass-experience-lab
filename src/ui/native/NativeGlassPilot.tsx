import React from 'react';
import {Text,View} from 'react-native';
/** Non-iOS safety fallback. The experiment is linked only from the iOS Pages screen. */
export default function NativeGlassPilot(){
 return <View style={{flex:1,alignItems:'center',justifyContent:'center',padding:24}}>
  <Text accessibilityRole="header" style={{fontSize:18,textAlign:'center'}}>
   The native Liquid Glass gesture pilot is available only on iOS.
  </Text>
 </View>;
}
