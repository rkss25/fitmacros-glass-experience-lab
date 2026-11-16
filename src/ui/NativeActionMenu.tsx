import React from 'react';
import {MenuView} from '@expo/ui/community/menu';

export type NativeActionItem={
 id:string;title:string;image?:'calendar'|'trash'|'carrot'|'fork.knife'|'plus'|
 'doc.on.doc'|'arrow.left.arrow.right'|'camera'|'photo.on.rectangle';
 destructive?:boolean;onPress:()=>void;
};

/** One SDK58 SwiftUI menu presentation/feedback owner for ALL iOS action menus.
 * The system provides press highlighting, touch dismissal and transition.
 * No React Native press timer or secondary visual overlay should be added here. */
export function NativeActionMenu({items,longPress=false,children}:{
 items:NativeActionItem[];longPress?:boolean;children:React.ReactNode;
}){
 return <MenuView shouldOpenOnLongPress={longPress}
  actions={items.map(item=>({
   id:item.id,title:item.title,
   ...(item.image?{image:item.image}:{}),
   ...(item.destructive?{attributes:{destructive:true}}:{})
  }))}
  onPressAction={event=>{
   items.find(item=>item.id===event.nativeEvent.event)?.onPress();
  }}>{children}</MenuView>;
}
