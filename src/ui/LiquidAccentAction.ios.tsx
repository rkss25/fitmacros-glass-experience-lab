import React from 'react';
import {SystemGlassAction} from './SystemGlassAction';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};

/**
 * Native iOS counterpart of LiquidAccentAction.
 * SwiftUI glassProminent owns the accent material, touch, hold suppression and
 * settling, while a bounded React Native slot preserves FixedModal header
 * alignment. Other platforms retain LiquidAccentAction.tsx -> GlassControl.
 *
 * No custom rim, image-backed green circle, animated scale or additional Host.
 * Real-device validation of the 44pt X/Check optical pairing is still required.
 */
export function LiquidAccentAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 return <SystemGlassAction label={label} onPress={onPress} accent
  size={size} disabled={disabled} testID={testID}>
  {children}
 </SystemGlassAction>;
}
