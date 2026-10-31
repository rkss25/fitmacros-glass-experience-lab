import React from 'react';
import {Platform} from 'react-native';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {GlassControl} from './GlassSurface';
import {NativeLiquidButton} from './NativeLiquidButton';

/**
 * Complete native system button on supported iOS, exact-size established
 * GlassControl elsewhere. Opt in only for independent circular actions.
 * FixedModal neutral X/Share/Erase now opt in at the exact same 44pt
 * outer slot used by the already-native green Check; modal body/gestures
 * remain React Native. Never substitute for the native tab bar's Plus.
 */
const nativeSystemGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 size?:number;accent?:boolean;disabled?:boolean;testID?:string;
};
export function SystemGlassAction({label,onPress,children,size=44,accent=false,disabled=false,testID}:Props){
 if(nativeSystemGlass)return <NativeLiquidButton label={label} onPress={onPress}
  size={size} accent={accent} disabled={disabled} testID={testID} suppressLongPress>
  {children}
 </NativeLiquidButton>;
 return <GlassControl label={label} onPress={onPress} disabled={disabled} testID={testID}
  variant={accent?'solidAccent':'floating'} style={{width:size,height:size,borderRadius:size/2}}>
  {children}
 </GlassControl>;
}
