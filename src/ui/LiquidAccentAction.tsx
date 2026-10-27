import React from 'react';
import {GlassControl} from './GlassSurface';
type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};
export function LiquidAccentAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 return <GlassControl label={label} onPress={onPress} variant="solidAccent"
  disabled={disabled} testID={testID} style={{width:size,height:size,borderRadius:size/2}}>
  {children}
 </GlassControl>;
}
