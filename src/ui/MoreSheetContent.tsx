import React from 'react';
import {Text,View} from 'react-native';
import {UserRound,Target,Palette,LayoutGrid,BookOpen,Info,FlaskConical} from 'lucide-react-native';
import {ListGroup,ListRow} from './SharedList';
import {colors,spacing} from './tokens';

export type MoreDestination='/profile'|'/goals'|'/appearance'|'/pages'|'/resources'|'/about'|'/settings'|'/simulator';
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
export function MoreSheetContent({onNavigate}:{onNavigate:(route:MoreDestination)=>void}){
 const group=(title:string,rows:MoreRow[])=><View style={{gap:11}} key={title}>
  <Text style={{fontSize:13,fontWeight:'600',color:colors.muted,paddingLeft:4}}>{title}</Text>
  <ListGroup>
   {rows.map(({title:label,subtitle,route,Icon},index)=><ListRow
    key={route} label={label} subtitle={subtitle} Icon={Icon} iconColor={colors.ink}
    index={index} testID={'more-'+route.slice(1)} onPress={()=>onNavigate(route)}/>)}
  </ListGroup>
 </View>;
 return <View style={{gap:spacing.lg,paddingBottom:spacing.lg}}>
  {group('Account & Preferences',account)}
  {group('Pages & Resources',resources)}
 </View>;
}
