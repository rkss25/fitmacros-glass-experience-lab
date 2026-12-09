import React from 'react';
import {Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {ChevronRight,Search,type LucideIcon} from 'lucide-react-native';
import {MatteAction} from './MatteAction';
import {FixedModalSurfaceContext} from './presentationSurface';
import {cardFillForAppearance,fixedModalCardFillForAppearance,colors,flatCardSurface,groupedMenuRow,radii,spacing,textRoles} from './tokens';
import {useAppearance} from './appearance';
import {groupedRowLabel} from './groupedRowLabel';
import {compactTextLineLimit} from './compactTextLineLimit';

/** Canonical grouped silhouette and separators for Library, Settings and
 * manager-style lists. Page-menu rows use one shared minimum geometry;
 * richer approved contents can grow without a competing density variant. */
export function ListGroup({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 const {isDark}=useAppearance();
 const modal=React.useContext(FixedModalSurfaceContext);
 // Derive directly from context; a previously painted light card must
 // never survive the navigation/theme commit when its screen is dark.
 return <View style={[flatCardSurface,{backgroundColor:modal?fixedModalCardFillForAppearance(isDark):cardFillForAppearance(isDark),
  borderRadius:radii.panel,overflow:'hidden'},style]}>
  {children}
 </View>;
}
/** A virtualized list cell uses the same canonical surface and silhouette.
 * Only the first/last actual result receives the group's outer corners. */
export function ListGroupCell({children,first,last}:{children:React.ReactNode;first:boolean;last:boolean}){
 return <ListGroup style={{borderRadius:0,borderTopLeftRadius:first?radii.panel:0,
  borderTopRightRadius:first?radii.panel:0,borderBottomLeftRadius:last?radii.panel:0,
  borderBottomRightRadius:last?radii.panel:0}}>{children}</ListGroup>;
}
/** One section title and outer contour; inner list rows use straight dividers. */
export function ListSection({title,children}:{title:string;children:React.ReactNode}){
 return <View style={{gap:spacing.xs}}>
  <Text style={{fontSize:13,fontWeight:'400',color:colors.muted,paddingLeft:4}}>{title}</Text>
  <ListGroup>{children}</ListGroup>
 </View>;
}
/** Shared manager row geometry: the existing native Widget Manager's 54pt
 * row, 12pt inset and 8pt gap. Do not change general search/page-list rows. */
export const managerMenuRow={minHeight:54,horizontalInset:spacing.md,verticalInset:5,contentGap:spacing.sm,label:{fontSize:14.5,fontWeight:'500'},value:{fontSize:16,fontWeight:'400'}} as const;
export function managerListRowStyle(index:number):ViewStyle{
 return {...sharedListRowStyle(index),minHeight:managerMenuRow.minHeight,
  paddingHorizontal:managerMenuRow.horizontalInset,paddingVertical:managerMenuRow.verticalInset,gap:managerMenuRow.contentGap};
}
/** Same section-heading anatomy used by the native Widget Manager. */
export function ManagerSectionHeading({label}:{label:string}){
 return <View style={{minHeight:46,justifyContent:'center'}}>
  <Text accessibilityRole="header" style={{fontSize:16,fontWeight:'500',color:colors.ink}}>{label}</Text>
 </View>;
}
export function sharedListRowStyle(index:number):ViewStyle{
 return {minHeight:groupedMenuRow.minHeight,paddingHorizontal:groupedMenuRow.horizontalInset,
  paddingVertical:groupedMenuRow.verticalInset,
  borderTopWidth:index===0?0:1,borderTopColor:colors.line,
  flexDirection:'row',alignItems:'center',gap:groupedMenuRow.contentGap};
}
export function ListRow({label,subtitle,Icon,iconColor,index=0,onPress,
 trailing,testID,manager=false}:{
 label:string;subtitle?:string;Icon?:LucideIcon;iconColor?:string;index?:number;
 onPress:()=>void;trailing?:React.ReactNode|false;testID?:string;manager?:boolean;
}){
 const modal=React.useContext(FixedModalSurfaceContext);
 const {fontScale}=useWindowDimensions();
 const lineLimit=compactTextLineLimit(fontScale,1);
 return <MatteAction grouped surface={modal?'modal-card':'content'} label={groupedRowLabel(label,subtitle)} kind="row" feedback="darken"
  testID={testID} onPress={onPress} style={manager?managerListRowStyle(index):sharedListRowStyle(index)}>
  {Icon&&<Icon size={groupedMenuRow.iconSize} color={iconColor??colors.accent}/>}
  <View style={{flex:1,minWidth:0,gap:groupedMenuRow.labelGap}}>
   <Text numberOfLines={lineLimit} style={{...(manager?managerMenuRow.label:textRoles.pageRowLabel),color:colors.ink}}>{label}</Text>
   {!!subtitle&&<Text numberOfLines={lineLimit} style={{...textRoles.pageRowSubtitle,color:colors.muted}}>{subtitle}</Text>}
  </View>
  {trailing===undefined?
   <ChevronRight size={19} color={colors.ink} opacity={.9}/>:
   trailing||null}
 </MatteAction>;
}
/** Noninteractive counterpart of ListRow; no press plane or chevron. */
export function ListValueRow({label,value,index=0,leading,manager=false}:{label:string;value:string;index?:number;leading?:React.ReactNode;manager?:boolean}){
 return <View accessible accessibilityLabel={label+', '+value} style={manager?managerListRowStyle(index):sharedListRowStyle(index)}>
  {leading}
  <Text style={{...(manager?managerMenuRow.label:textRoles.pageRowLabel),color:colors.ink,flex:1,minWidth:0}}>{label}</Text>
  <Text style={{...(manager?managerMenuRow.value:textRoles.pageRowSubtitle),color:colors.muted,textAlign:'right',fontVariant:['tabular-nums']}}>{value}</Text>
 </View>;
}
/** Rows with arbitrary approved content reuse exactly the same grouped
 * menu-list material, divider and press owner as canonical ListRow.
 * This is for food/nutrient contents, not a separate card or shadow surface.
 */
export function ListContentRow({index,label,onPress,children,testID}:{
 index:number;label:string;onPress?:()=>void;children:React.ReactNode;testID?:string;
}){
 const modal=React.useContext(FixedModalSurfaceContext);
 // Static confirmation rows share the same exact content geometry, without
 // wrapping interactive More menus in a second pressable.
 if(!onPress)return <View testID={testID} style={{...sharedListRowStyle(index),width:'100%',gap:0}}>
  <View style={{flex:1,minWidth:0}}>{children}</View>
 </View>;
 return <MatteAction grouped surface={modal?'modal-card':'content'} label={label} kind="row" feedback="darken"
  immediate onPress={onPress} testID={testID} style={{
   ...sharedListRowStyle(index),width:'100%',gap:0
  }}>
  <View style={{flex:1,minWidth:0}}>{children}</View>
 </MatteAction>;
}
/** The empty row stays INSIDE the same group silhouette, not floating as
 * uncontained helper copy or an unrelated empty-state card.
 */
export function ListEmptyRow({message}:{message:string}){
 return <View testID="shared-list-empty-row" style={{
  ...sharedListRowStyle(0),justifyContent:'center'
 }}>
  <Text style={{flex:1,textAlign:'center',fontSize:13,color:colors.muted}}>
   {message}
  </Text>
 </View>;
}
/** One unboxed, centered no-results presentation for the active search view.
 * Never repeat it as grouped rows in individual sources or hidden tabs.
 */
export function ListSearchEmptyState({title,description}:{
 title:string;description:string;
}){
 return <View testID="shared-list-search-empty-state"
  style={{flex:1,alignItems:'center',justifyContent:'center',
   paddingHorizontal:spacing.lg,gap:12}}>
  <Search size={42} strokeWidth={1.8} color={colors.muted}/>
  <Text accessibilityRole="header" style={{fontSize:20,fontWeight:'600',
   color:colors.ink,textAlign:'center'}}>{title}</Text>
  <Text style={{fontSize:15,lineHeight:22,color:colors.muted,textAlign:'center',
   maxWidth:335}}>{description}</Text>
 </View>;
}
/** Native-like centered empty content; all categories use one composition. */
export function ListEmptyState({title,description,Icon,onCreate,createLabel='Create item'}:{
 title:string;description:string;Icon:LucideIcon;onCreate:()=>void;createLabel?:string;
}){
 return <View testID="shared-list-empty-state" style={{width:'100%',alignItems:'center',justifyContent:'center',paddingHorizontal:spacing.lg,gap:spacing.base}}>
  <Icon size={47} strokeWidth={1.8} color={colors.muted}/>
  <Text accessibilityRole="header" style={{fontSize:22,fontWeight:'600',color:colors.ink,
   textAlign:'center'}}>{title}</Text>
  <Text style={{fontSize:16,lineHeight:23,color:colors.muted,textAlign:'center',
   maxWidth:340}}>{description}</Text>
  <MatteAction label={createLabel}
   kind="accent" feedback="darken" onPress={onCreate}
   style={{minHeight:49,minWidth:144,borderRadius:26,paddingHorizontal:27,
    alignItems:'center',justifyContent:'center'}}>
   <Text style={{color:'#FFFFFF',fontSize:16,fontWeight:'600'}}>Create</Text>
  </MatteAction>
 </View>;
}
