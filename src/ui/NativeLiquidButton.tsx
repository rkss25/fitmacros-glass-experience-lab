import React from 'react';
type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;
 accent?:boolean;disabled?:boolean;testID?:string;suppressLongPress?:boolean};
/** TypeScript resolver only. Non-iOS callers never mount the native SwiftUI button. */
export function NativeLiquidButton(_props:Props):React.ReactNode{return null;}
