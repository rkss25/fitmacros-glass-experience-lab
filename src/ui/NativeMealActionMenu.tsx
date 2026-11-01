import React from 'react';

export type NativeMealAction={
 id:'copy'|'move'|'delete';title:string;image:'doc.on.doc'|'arrow.left.arrow.right'|'trash';destructive?:boolean;onPress:()=>void;
};
/** The existing anchored React Native FloatingModal owns web/PWA/Android menus. */
export function NativeMealActionMenu({children}:{
 items:NativeMealAction[];shouldOpenOnLongPress?:boolean;children:React.ReactNode;
}){
 return <>{children}</>;
}
