import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import {Ellipsis} from 'lucide-react-native';
import {colors} from './tokens';
import {MenuView} from '@expo/ui/community/menu';
import {Host,Menu,Button,RNHostView} from '@expo/ui/swift-ui';
import {buttonStyle,menuIndicator,menuStyle} from '@expo/ui/swift-ui/modifiers';

export type NativeActionItem={
 id:string;title:string;image?:'calendar'|'trash'|'carrot'|'fork.knife'|'plus'|
 'doc.on.doc'|'arrow.left.arrow.right'|'camera'|'photo.on.rectangle'|'clock.arrow.circlepath'|'pencil'|'star'|'star.fill'|'info.circle';
 destructive?:boolean;onPress:()=>void;
};

/** ONE menu action/presentation owner. Long-pressed food rows use SwiftUI
 * Menu(primaryAction:) instead of ContextMenu: tap opens details, hold opens
 * Copy/Move/Delete WITHOUT the raised/blurred context-menu preview.
 * Other native ellipsis menus keep their existing MenuView tap behavior.
 */
export function NativeActionMenu({items,longPress=false,onPrimaryAction,children}:{
 items:NativeActionItem[];longPress?:boolean;
 onPrimaryAction?:()=>void;children:React.ReactElement;
}){
 if(Platform.OS==='ios'&&longPress){
  return <Host matchContents style={{width:'100%'}}>
   <Menu label={<RNHostView matchContents>{children}</RNHostView>}
    onPrimaryAction={onPrimaryAction}
    modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden')]}>
    {items.map(item=><Button key={item.id} label={item.title}
     systemImage={item.image} role={item.destructive?'destructive':undefined}
     onPress={item.onPress}/>)}
   </Menu>
  </Host>;
 }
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

/** Shared Logs title/action geometry; hitbox does not determine title height. */
export const moreActionTitleHeight=26;
export const moreActionPlacement:ViewStyle={position:'absolute',right:0,top:-9,width:44,height:44};

/** Canonical 44pt label for native More menus (Logs and confirmation). */
export function MoreActionLabel({label,testID}:{label:string;testID?:string}){
 return <View testID={testID} accessible accessibilityRole="button" accessibilityLabel={label}
  style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
  <Ellipsis size={21} color={colors.ink}/>
 </View>;
}
