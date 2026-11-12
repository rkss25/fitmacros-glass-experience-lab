import React from 'react';
import {Platform} from 'react-native';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {GlassControl} from './GlassSurface';
import {NativeLiquidButton} from './NativeLiquidButton';

/**
 * Complete native system button on supported iOS, exact-size established
 * ordinary opaque GlassControl elsewhere. Opt in only for independent circular actions.
 * Use for isolated camera/voice/logging actions. FixedModal X/Check/
 * Share/Erase deliberately retain one React Native GlassControl geometry
 * with genuine Apple GlassView material, after iPhone screenshots showed
 * the native Host controls were vertically misaligned.
 * The center Plus is the fifth system NativeTabs trigger, not a detached
 * glass button. This helper remains for legitimate isolated camera/voice actions.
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
