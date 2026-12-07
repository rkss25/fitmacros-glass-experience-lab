import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import {Ellipsis} from 'lucide-react-native';
import {colors} from './tokens';
import {MenuView} from '@expo/ui/community/menu';
import {Host,Menu,Button,RNHostView,Section} from '@expo/ui/swift-ui';
import {buttonStyle,menuIndicator,menuStyle,disabled as disabledModifier} from '@expo/ui/swift-ui/modifiers';

export type NativeActionItem={
 id:string;title:string;image?:'calendar'|'trash'|'carrot'|'fork.knife'|'plus'|
 'doc.on.doc'|'arrow.left.arrow.right'|'camera'|'photo.on.rectangle'|'clock.arrow.circlepath'|'pencil'|'star'|'star.fill'|'info.circle';
 destructive?:boolean;disabled?:boolean;sectionStart?:boolean;onPress:()=>void;
};

/** Explicit semantic section boundaries, never blank rows or empty sections. */
export function nativeActionSections<T extends {sectionStart?:boolean}>(items:readonly T[]):T[][]{
 const sections:T[][]=[];
 for(const item of items){
  if(!sections.length||item.sectionStart)sections.push([]);
  sections[sections.length-1]!.push(item);
 }
 return sections;
}
/** ONE menu action/presentation owner. Long-pressed food rows use SwiftUI
 * Menu(primaryAction:) instead of ContextMenu: tap opens details, hold opens
 * Copy/Move/Delete WITHOUT the raised/blurred context-menu preview.
 * Other native ellipsis menus keep their existing MenuView tap behavior.
 */
export function NativeActionMenu({items,longPress=false,onPrimaryAction,children}:{
 items:NativeActionItem[];longPress?:boolean;
 onPrimaryAction?:()=>void;children:React.ReactElement;
}){
 const sections=nativeActionSections(items);
 const invoke=(item:NativeActionItem)=>{if(!item.disabled)item.onPress();};
 const nativeButton=(item:NativeActionItem)=><Button key={item.id} label={item.title}
  systemImage={item.image} role={item.destructive?'destructive':undefined}
  modifiers={item.disabled?[disabledModifier(true)]:undefined}
  onPress={()=>invoke(item)}/>;
 if(Platform.OS==='ios'&&longPress){
  return <Host matchContents style={{width:'100%'}}>
   <Menu label={<RNHostView matchContents>{children}</RNHostView>}
    onPrimaryAction={onPrimaryAction}
    modifiers={[menuStyle('button'),buttonStyle('plain'),menuIndicator('hidden')]}>
    {sections.length>1?sections.map(section=><Section key={section[0]!.id}>
     {section.map(nativeButton)}
    </Section>):items.map(nativeButton)}
   </Menu>
  </Host>;
 }
 const leaf=(item:NativeActionItem)=>({
  id:item.id,title:item.title,
  ...(item.image?{image:item.image}:{}),
  ...(item.destructive||item.disabled?{attributes:{destructive:item.destructive,disabled:item.disabled}}:{})
 });
 return <MenuView shouldOpenOnLongPress={longPress}
  actions={sections.length>1?sections.map(section=>({
   id:'section-'+section[0]!.id,title:'',displayInline:true,subactions:section.map(leaf)
  })):items.map(leaf)}
  onPressAction={event=>{
   const item=items.find(item=>item.id===event.nativeEvent.event);
   if(item)invoke(item);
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
