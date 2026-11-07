import React from 'react';
import {useRouter} from 'expo-router';
import {SettingsCard,SettingsPage,SettingsNavigationRow,HelperText} from '../src/ui/SettingsPage';

const mainPages=[
 {title:'Logs',route:'/today'},
 {title:'Insights',route:'/insights'},
 {title:'Outlook',route:'/outlook'},
 {title:'Library',route:'/library'}
] as const;
const accountPages=[
 {title:'Profile',route:'/profile'},
 {title:'Goals & Nutrition Targets',route:'/goals'},
 {title:'Appearance',route:'/appearance'}
] as const;
const resources=[
 {title:'Help & Resources',route:'/resources'},
 {title:'About fitmacros',route:'/about'},
 {title:'Demo Tools',route:'/settings'}
] as const;

/** Discover existing Lab destinations; all rows navigate to a real screen. */
export default function Pages(){
 const router=useRouter();
 const group=(title:string,items:readonly {title:string;route:typeof mainPages[number]['route']|
  typeof accountPages[number]['route']|typeof resources[number]['route']}[])=>
  <SettingsCard title={title} key={title}>
   {items.map(item=><SettingsNavigationRow key={item.route} title={item.title}
    testID={'pages-'+item.route.slice(1)} onPress={()=>router.push(item.route)}/>)}
  </SettingsCard>;
 return <SettingsPage route="/pages" title="Pages">
  <HelperText>Explore the screens available in this local fitmacros demonstration.</HelperText>
  {group('Daily Tracking',mainPages)}
  {group('Account & Preferences',accountPages)}
  {group('Resources',resources)}
 </SettingsPage>;
}
