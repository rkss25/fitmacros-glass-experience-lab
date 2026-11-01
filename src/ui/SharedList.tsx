import React from 'react';
import {Pressable,Text,View,type ViewStyle} from 'react-native';
import {ChevronRight,type LucideIcon} from 'lucide-react-native';
import {MatteAction} from './MatteAction';
import {colors,flatCardSurface,radii,spacing} from './tokens';

/** Canonical group silhouette and separators for Library, Settings and
 * manager-style lists. Density and controls vary without changing row anatomy. */
export function ListGroup({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 return <View style={[flatCardSurface,{borderRadius:radii.panel,overflow:'hidden'},style]}>
  {children}
 </View>;
}
export function sharedListRowStyle(index:number,density:'regular'|'compact'='regular'):ViewStyle{
 return {minHeight:density==='compact'?58:74,paddingHorizontal:16,
  paddingVertical:density==='compact'?10:13,
  borderTopWidth:index===0?0:1,borderTopColor:colors.line,
  flexDirection:'row',alignItems:'center',gap:13};
}
export function ListRow({label,subtitle,Icon,iconColor,index=0,onPress,
 trailing,density='regular',testID}:{
 label:string;subtitle?:string;Icon?:LucideIcon;iconColor?:string;index?:number;
 onPress:()=>void;trailing?:React.ReactNode|false;density?:'regular'|'compact';testID?:string;
}){
 return <MatteAction label={label} kind="row" feedback="darken"
  testID={testID} onPress={onPress} style={sharedListRowStyle(index,density)}>
  {Icon&&<Icon size={23} color={iconColor??colors.accent}/>}
  <View style={{flex:1,minWidth:0,gap:3}}>
   <Text numberOfLines={1} style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{label}</Text>
   {!!subtitle&&<Text numberOfLines={1} style={{fontSize:13,lineHeight:18,color:colors.muted}}>{subtitle}</Text>}
  </View>
  {trailing===undefined?<ChevronRight size={19} color={colors.quiet}/>:trailing||null}
 </MatteAction>;
}
/** Native-like centered empty content; all categories use one composition. */
export function ListEmptyState({title,description,Icon,onCreate}:{
 title:string;description:string;Icon:LucideIcon;onCreate:()=>void;
}){
 return <View testID="shared-list-empty-state" style={{flex:1,minHeight:390,
  alignItems:'center',justifyContent:'center',paddingHorizontal:spacing.lg,gap:15}}>
  <Icon size={47} strokeWidth={1.8} color={colors.muted}/>
  <Text accessibilityRole="header" style={{fontSize:22,fontWeight:'700',color:colors.ink,
   textAlign:'center'}}>{title}</Text>
  <Text style={{fontSize:16,lineHeight:23,color:colors.muted,textAlign:'center',
   maxWidth:340,marginTop:-6}}>{description}</Text>
  <Pressable accessibilityRole="button" accessibilityLabel={'Create '+title.replace(/^No /,'')}
   onPress={onCreate} style={({pressed})=>({minHeight:49,minWidth:144,
    borderRadius:26,paddingHorizontal:27,alignItems:'center',justifyContent:'center',
    marginTop:13,backgroundColor:colors.accent,opacity:pressed?0.78:1})}>
   <Text style={{color:'#FFFFFF',fontSize:16,fontWeight:'600'}}>Create</Text>
  </Pressable>
 </View>;
}
