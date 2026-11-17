import {View} from 'react-native';
import {Button,HStack,Host,Label,Menu,RNHostView} from '@expo/ui/swift-ui';
import {
 accessibilityLabel,animation,Animation,buttonStyle,frame,glassEffect,menuIndicator,menuStyle
} from '@expo/ui/swift-ui/modifiers';
import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
import {HeaderActionGlyph} from './HeaderActionGlyph';
import {colors} from './tokens';
import {HEADER_ACTION_SIZE,HEADER_ACTION_GAP,headerPillWidth} from './headerMaterialMath';

export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon;menuItems?:readonly HeaderMenuAction[]};
type Props={items:NativeHeaderItem[];menuItems:readonly HeaderMenuAction[];
 onAction:(id:string)=>void;fixedHostWidth?:boolean};

const HOST_WIDTH=headerPillWidth(4);
const SIZE=HEADER_ACTION_SIZE;
const GAP=HEADER_ACTION_GAP;
const SEPARATION=12;

/** Shared persistent SwiftUI header:
 *  - Share + Settings belong to ONE native glass capsule;
 *  - More, Create, Edit and Configure are individual native glass controls;
 *  - no invisible full-width SwiftUI hit surface or animated RN hit layer.
 *
 * The actual Host bounds follow only visible targets; every native Button/Menu
 * has a real 44x44 label as well as its 44x44 frame. SwiftUI owns the feedback
 * and cross-screen spring; no delayed tap/hold arbitration is added in JS.
 */
export function NativeAdaptiveHeader({items,menuItems,onAction,fixedHostWidth=true}:Props){
 const grouped=items.filter(item=>['share','settings','sort','plus'].includes(item.id));
 const isolated=items.filter(item=>!['share','settings','sort','plus'].includes(item.id));
 const groupWidth=headerPillWidth(grouped.length);
 const width=groupWidth+(grouped.length&&isolated.length?SEPARATION:0)+
  isolated.length*SIZE+Math.max(0,isolated.length-1)*SEPARATION;
 const signature=items.map(item=>item.id).join('|');
 const glyph=(item:NativeHeaderItem)=>{
  const Icon=item.Icon;
  return <RNHostView matchContents>
   <View pointerEvents="none" accessible={false}
    accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    style={{width:SIZE,height:SIZE,alignItems:'center',justifyContent:'center'}}>
    <HeaderActionGlyph Icon={Icon}/>
   </View>
  </RNHostView>;
 };
 // Use the exact shared Lucide component within SwiftUI's native Label.
 // RNHostView is already the canonical bridge for visible header/row artwork.
 // iOS Menu extraction of hosted glyphs requires on-device verification.
 const menuGlyph=(Icon:LucideIcon,destructive=false)=><RNHostView matchContents>
  <View pointerEvents="none" accessible={false}
   accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
   style={{width:20,height:20,alignItems:'center',justifyContent:'center'}}>
   <Icon size={19} color={destructive?colors.danger:colors.ink}/>
  </View>
 </RNHostView>;
 const control=(item:NativeHeaderItem)=>{
  const modifiers=[buttonStyle('plain'),frame({width:SIZE,height:SIZE}),accessibilityLabel(item.label)];
  if(item.menuItems||item.id==='more'||item.id==='create')return <Menu key={item.id} label={glyph(item)}
   modifiers={[...modifiers,menuStyle('button'),menuIndicator('hidden')]}>
   {(item.menuItems??menuItems).map((action,i)=>action.Icon?
    <Button key={action.label+i} role={action.destructive?'destructive':undefined}
     onPress={action.onPress}>
     <Label title={action.label} icon={menuGlyph(action.Icon,action.destructive)}/>
    </Button>:
    <Button key={action.label+i} label={action.label}
     systemImage={action.systemImage} role={action.destructive?'destructive':undefined}
     onPress={action.onPress}/>)}
  </Menu>;
  return <Button key={item.id} onPress={()=>onAction(item.id)}
   modifiers={modifiers}>{glyph(item)}</Button>;
 };
 if(!items.length)return null;
 return <View pointerEvents="box-none" testID="native-adaptive-header"
  style={{width:fixedHostWidth?HOST_WIDTH:width,height:SIZE,alignItems:'flex-end'}}>
  <Host style={{width,height:SIZE}}>
   <HStack spacing={SEPARATION} modifiers={[
    frame({width,height:SIZE}),
    animation(Animation.spring({duration:0.36}),signature)
   ]}>
    {grouped.length?<HStack spacing={GAP} modifiers={[
     frame({width:groupWidth,height:SIZE}),
     glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}}),
     animation(Animation.spring({duration:0.36}),grouped.length)
    ]}>{grouped.map(control)}</HStack>:null}
    {isolated.map(item=><HStack key={item.id} spacing={0} modifiers={[
     frame({width:SIZE,height:SIZE}),
     glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})
    ]}>{control(item)}</HStack>)}
   </HStack>
  </Host>
 </View>;
}
