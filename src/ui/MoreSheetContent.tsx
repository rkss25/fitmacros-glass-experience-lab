import React from 'react';
import {Text,View} from 'react-native';
import {UserRound,Target,Palette,LayoutGrid,BookOpen,Info,FlaskConical,ChevronRight} from 'lucide-react-native';
import {MatteAction} from './MatteAction';
import {colors,flatCardSurface,spacing,radii} from './tokens';

export type MoreDestination='/profile'|'/goals'|'/appearance'|'/pages'|'/resources'|'/about'|'/settings'|'/simulator';
type MoreRow={title:string;subtitle:string;route:MoreDestination;Icon:typeof UserRound};
const account:MoreRow[]=[
 {title:'Profile',subtitle:'Personal Information & Body Details',route:'/profile',Icon:UserRound},
 {title:'Goals',subtitle:'Goals & Nutrition Targets',route:'/goals',Icon:Target},
 {title:'Appearance',subtitle:'Light, Dark & System Themes',route:'/appearance',Icon:Palette},
];
const resources:MoreRow[]=[
 {title:'Simulator',subtitle:'Scenarios & Projections',route:'/simulator',Icon:LayoutGrid},
 {title:'Pages',subtitle:'Explore Available Screens',route:'/pages',Icon:LayoutGrid},
 {title:'Help & Resources',subtitle:'Guides & Support',route:'/resources',Icon:BookOpen},
 {title:'About fitmacros',subtitle:'Application Information',route:'/about',Icon:Info},
 {title:'Demo Tools',subtitle:'Restart Onboarding & Reset Demo Data',route:'/settings',Icon:FlaskConical},
];
export function MoreSheetContent({onNavigate}:{onNavigate:(route:MoreDestination)=>void}){
 const group=(title:string,rows:MoreRow[])=><View style={{gap:11}} key={title}>
  <Text style={{fontSize:13,fontWeight:'600',color:colors.muted,paddingLeft:4}}>{title}</Text>
  <View style={{...flatCardSurface,borderRadius:radii.card,overflow:'hidden'}}>
   {rows.map(({title:label,subtitle,route,Icon},i)=><MatteAction key={route} label={'Open '+label} kind="row" feedback="darken" immediate
    testID={'more-'+route.slice(1)} onPress={()=>onNavigate(route)}
    style={{minHeight:68,paddingHorizontal:16,paddingVertical:12,flexDirection:'row',
     alignItems:'center',gap:13,borderTopWidth:i?1:0,borderTopColor:colors.line}}>
    <Icon size={22} color={colors.ink}/>
    <View style={{flex:1,gap:3}}>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{label}</Text>
     <Text style={{fontSize:13,color:colors.muted,lineHeight:18}}>{subtitle}</Text>
    </View>
    <ChevronRight size={18} color={colors.quiet}/>
   </MatteAction>)}
  </View>
 </View>;
 return <View style={{gap:spacing.lg,paddingBottom:spacing.lg}}>
  {group('Account & Preferences',account)}
  {group('Pages & Resources',resources)}
 </View>;
}
