import React from 'react';

export type {NativeMealAction} from './mealActionModel';
import type {NativeMealAction} from './mealActionModel';
/** The existing anchored React Native FloatingModal owns web/PWA/Android menus. */
export function NativeMealActionMenu({children}:{
 items:NativeMealAction[];shouldOpenOnLongPress?:boolean;children:React.ReactNode;
}){
 return <>{children}</>;
}
