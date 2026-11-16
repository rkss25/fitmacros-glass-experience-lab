import React from 'react';
import {GlassControl} from './GlassSurface';

/**
 * Compatibility entry point for isolated camera, voice and logging actions.
 * All iOS glass actions now render through the same genuine UIKit
 * GlassView-backed GlassControl as Check, Today, modal and page actions.
 * No competing SwiftUI Host hitboxes, RN scale, hold recognizers or fallback
 * material on supported iOS Liquid Glass are introduced here.
 */
type Props={
 label:string;onPress:()=>void;children:React.ReactNode;
 size?:number;accent?:boolean;disabled?:boolean;testID?:string;
};
export function SystemGlassAction({label,onPress,children,size=44,accent=false,disabled=false,testID}:Props){
 return <GlassControl label={label} onPress={onPress} disabled={disabled} testID={testID}
  variant={accent?'solidAccent':'floating'}
  style={{width:size,height:size,borderRadius:size/2}}>{children}</GlassControl>;
}
