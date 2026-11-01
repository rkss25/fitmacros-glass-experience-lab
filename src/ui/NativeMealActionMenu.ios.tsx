import React from 'react';
import {NativeActionMenu} from './NativeActionMenu';

export type NativeMealAction={
 id:'copy'|'move'|'delete';title:string;image:'doc.on.doc'|'arrow.left.arrow.right'|'trash';destructive?:boolean;onPress:()=>void;
};

/** Native iOS Menu for the Total ellipsis, ContextMenu for a held food row.
 * React Native FloatingModal is deliberately NOT mounted for these triggers on iOS.
 */
export function NativeMealActionMenu({items,shouldOpenOnLongPress=false,children}:{
 items:NativeMealAction[];shouldOpenOnLongPress?:boolean;children:React.ReactNode;
}){
 return <NativeActionMenu longPress={shouldOpenOnLongPress} items={items}>
  {children}
 </NativeActionMenu>;
}
