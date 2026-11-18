import React from 'react';
import {View} from 'react-native';
import {UserRound,Target,Palette,Bell,LayoutGrid,BookOpen,Info,FlaskConical} from 'lucide-react-native';
import {ListSection,ListRow} from './SharedList';
import {colors,spacing,sectionStackGap} from './tokens';

export type MoreDestination='/profile'|'/goals'|'/appearance'|'/pages'|'/resources'|'/about'|'/settings'|'/simulator'|'/notifications';
export type MoreRow={title:string;subtitle:string;route:MoreDestination;Icon:typeof UserRound};
const account:MoreRow[]=[
 {title:'Profile',subtitle:'Personal Information & Body Details',route:'/profile',Icon:UserRound},
 {title:'Goals',subtitle:'Goals & Nutrition Targets',route:'/goals',Icon:Target},
 {title:'Appearance',subtitle:'Light, Dark & System Themes',route:'/appearance',Icon:Palette},
 {title:'Notifications',subtitle:'Notification Permissions & Alerts',route:'/notifications',Icon:Bell},
];
const resources:MoreRow[]=[
 {title:'Pages',subtitle:'Explore Available Screens',route:'/pages',Icon:LayoutGrid},
 {title:'Help & Resources',subtitle:'Guides & Support',route:'/resources',Icon:BookOpen},
 {title:'About fitmacros',subtitle:'Application Information',route:'/about',Icon:Info},
 {title:'Demo Tools',subtitle:'Restart Onboarding & Reset Demo Data',route:'/settings',Icon:FlaskConical},
];
/** Shared Settings destination data for native and fallback renderers. */
export const moreNavigationSections=[
 {key:'account',title:'Account & Preferences',rows:account},
 {key:'resources',title:'Pages & Resources',rows:resources}
] as const;
export function MoreSheetContent({onNavigate}:{onNavigate:(route:MoreDestination)=>void}){
 const group=(title:string,rows:MoreRow[])=><ListSection title={title} key={title}>
  {rows.map(({title:label,subtitle,route,Icon},index)=><ListRow
   key={route} label={label} subtitle={subtitle} Icon={Icon} iconColor={colors.ink}
   index={index} testID={'more-'+route.slice(1)} onPress={()=>onNavigate(route)}/>)}
 </ListSection>;
 return <View style={{gap:sectionStackGap,paddingBottom:spacing.lg}}>
  {moreNavigationSections.map(section=>group(section.title,section.rows as MoreRow[]))}
 </View>;
}
