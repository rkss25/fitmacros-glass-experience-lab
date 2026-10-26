import React from 'react';
import {useRouter} from 'expo-router';
import {SettingsCard,SettingsPage,SettingsNavigationRow,HelperText} from '../src/ui/SettingsPage';
export default function Pages(){
 const router=useRouter();
 return <SettingsPage route="/pages" title="Pages">
  <SettingsCard title="Explore fitmacros">
   <HelperText>This section is being expanded. The existing screens below are available in the Lab.</HelperText>
   {([{title:'Food Logs',route:'/today'},{title:'Insights',route:'/insights'},
     {title:'Food Library',route:'/library'},{title:'Simulator',route:'/simulator'}] as const).map(x=>
    <SettingsNavigationRow key={x.route} title={x.title} testID={'pages-'+x.route.slice(1)}
     onPress={()=>router.push(x.route)}/>)}
  </SettingsCard>
 </SettingsPage>;
}
