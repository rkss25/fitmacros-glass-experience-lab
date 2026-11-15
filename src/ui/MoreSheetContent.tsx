import React from 'react';
import {View} from 'react-native';
import {UserRound,Target,Palette,LayoutGrid,BookOpen,Info,FlaskConical} from 'lucide-react-native';
import {ListSection,ListRow} from './SharedList';
import {colors,spacing} from './tokens';

export type MoreDestination='/profile'|'/goals'|'/appearance'|'/pages'|'/resources'|'/about'|'/settings'|'/simulator';
export type MoreRow={title:string;route:MoreDestination;Icon:typeof UserRound};
const account:MoreRow[]=[
 {title:'Profile',route:'/profile',Icon:UserRound},
 {title:'Goals',route:'/goals',Icon:Target},
 {title:'Appearance',route:'/appearance',Icon:Palette},
];
const resources:MoreRow[]=[
 {title:'Pages',route:'/pages',Icon:LayoutGrid},
 {title:'Help & Resources',route:'/resources',Icon:BookOpen},
 {title:'About fitmacros',route:'/about',Icon:Info},
 {title:'Demo Tools',route:'/settings',Icon:FlaskConical},
];
/** Shared Settings destination data for native and fallback renderers. */
export const moreNavigationSections=[
 {key:'account',title:'Account & Preferences',rows:account},
 {key:'resources',title:'Pages & Resources',rows:resources}
] as const;
export function MoreSheetContent({onNavigate}:{onNavigate:(route:MoreDestination)=>void}){
 const group=(title:string,rows:MoreRow[])=><ListSection title={title} key={title}>
  {rows.map(({title:label,route,Icon},index)=><ListRow
   key={route} label={label} Icon={Icon} iconColor={colors.ink}
   index={index} testID={'more-'+route.slice(1)} onPress={()=>onNavigate(route)}/>)}
 </ListSection>;
 return <View style={{gap:spacing.lg,paddingBottom:spacing.lg}}>
  {moreNavigationSections.map(section=>group(section.title,section.rows as MoreRow[]))}
 </View>;
}
