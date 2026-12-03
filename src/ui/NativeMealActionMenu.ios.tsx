import React from 'react';
import {NativeActionMenu} from './NativeActionMenu';

import type {NativeMealAction} from './mealActionModel';
export type {NativeMealAction} from './mealActionModel';

/** All food actions reuse one canonical NativeActionMenu. Food rows opt into
 * the SwiftUI Menu primaryAction/hold presentation (no raised preview);
 * Total ellipsis continues to use the ordinary native tap menu.
 */
export function NativeMealActionMenu({items,shouldOpenOnLongPress=false,onPrimaryAction,children}:{
 items:NativeMealAction[];shouldOpenOnLongPress?:boolean;
 onPrimaryAction?:()=>void;children:React.ReactElement;
}){
 return <NativeActionMenu longPress={shouldOpenOnLongPress}
  onPrimaryAction={onPrimaryAction} items={items}>
  {children}
 </NativeActionMenu>;
}
