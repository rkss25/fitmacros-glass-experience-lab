import React from 'react';
import {Text,View} from 'react-native';
import {UserRound,Target,Palette,LayoutGrid,BookOpen,Info,FlaskConical,ChevronRight} from 'lucide-react-native';
import {FixedModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {colors,fixedModalCardSurface,spacing,radii,typography} from './tokens';

export type MoreDestination='/profile'|'/goals'|'/appearance'|'/pages'|'/resources'|'/about'|'/settings';
type MoreRow={title:string;subtitle:string;route:MoreDestination;Icon:typeof UserRound};
const account:MoreRow[]=[
 {title:'Profile',subtitle:'Personal Information & Body Details',route:'/profile',Icon:UserRound},
 {title:'Goals',subtitle:'Goals & Nutrition Targets',route:'/goals',Icon:Target},
 {title:'Appearance',subtitle:'Light, Dark & System Themes',route:'/appearance',Icon:Palette},
];
const resources:MoreRow[]=[
 {title:'Pages',subtitle:'Explore Available Screens',route:'/pages',Icon:LayoutGrid},
 {title:'Help & Resources',subtitle:'Guides & Support',route:'/resources',Icon:BookOpen},
 {title:'About fitmacros',subtitle:'Application Information',route:'/about',Icon:Info},
 {title:'Demo Tools',subtitle:'Restart Onboarding & Reset Demo Data',route:'/settings',Icon:FlaskConical},
];
export function MoreSheet({visible,onClose,onDismissComplete,onNavigate}:{visible:boolean;onClose:()=>void;onDismissComplete?:()=>void;onNavigate:(route:MoreDestination)=>void}){
 const group=(title:string,rows:MoreRow[])=><View style={{gap:spacing.sm}} key={title}>
  <Text style={{fontSize:typography.caption,fontWeight:'600',color:colors.muted,paddingLeft:spacing.xs}}>{title}</Text>
  <View style={{...fixedModalCardSurface,borderRadius:radii.card,overflow:'hidden'}}>
   {rows.map(({title:label,subtitle,route,Icon},i)=><MatteAction key={route} label={'Open '+label} kind="row" surface="modal-card" feedback="darken"
    testID={'more-'+route.slice(1)} onPress={()=>onNavigate(route)}
    style={{minHeight:66,paddingHorizontal:spacing.base,paddingVertical:11,flexDirection:'row',
     alignItems:'center',gap:13,borderTopWidth:i?1:0,borderTopColor:colors.line}}>
    <Icon size={22} color={colors.ink}/>
    <View style={{flex:1,gap:3}}>
     <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>{label}</Text>
     <Text style={{fontSize:typography.caption,color:colors.muted}}>{subtitle}</Text>
    </View>
    <ChevronRight size={18} color={colors.quiet}/>
   </MatteAction>)}
  </View>
 </View>;
 return <FixedModal visible={visible} title="More" rightAction="none" onClose={onClose} onDismissComplete={onDismissComplete} testID="more-fixed-modal">
  <View style={{gap:spacing.lg,paddingBottom:spacing.lg}}>
   {group('Account & Preferences',account)}
   {group('Pages & Resources',resources)}
  </View>
 </FixedModal>;
}
