import React from 'react';
import {SystemGlassAction} from './SystemGlassAction';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};

/** Available native-accent standalone action adapter.
 * FixedModal no longer uses this SwiftUI Host path: real iPhone screenshots
 * showed X/Check misalignment. The modal uses one React Native GlassControl
 * geometry backed by genuine native GlassView tint instead.
 * Do not substitute this adapter back into FixedModal without fresh device
 * evidence, or use it to implement the independent Plus.
 */
export function LiquidAccentAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 return <SystemGlassAction label={label} onPress={onPress} accent
  size={size} disabled={disabled} testID={testID}>
  {children}
 </SystemGlassAction>;
}
