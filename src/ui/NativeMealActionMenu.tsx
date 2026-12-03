import React from 'react';

import type {NativeMealAction} from './mealActionModel';
export type {NativeMealAction} from './mealActionModel';
/** The existing anchored React Native FloatingModal owns web/PWA/Android menus. */
export function NativeMealActionMenu({children}:{
 items:NativeMealAction[];shouldOpenOnLongPress?:boolean;
 onPrimaryAction?:()=>void;children:React.ReactElement;
}){
 return <>{children}</>;
}
