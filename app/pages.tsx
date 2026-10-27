import React from 'react';
import {Platform} from 'react-native';
import {useRouter,type Href} from 'expo-router';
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
  {Platform.OS==='ios'&&<SettingsCard title="Native iOS interaction pilot">
   <HelperText>Isolated gesture study: drag glass selectors, compare light-theme materials, and hold icon actions. No changes to the real navigation.</HelperText>
   <SettingsNavigationRow title="Open Liquid Glass Interaction Pilot" testID="pages-native-glass-pilot"
    onPress={()=>router.push('/native-glass-pilot' as Href)}/>
  </SettingsCard>}
 </SettingsPage>;
}
