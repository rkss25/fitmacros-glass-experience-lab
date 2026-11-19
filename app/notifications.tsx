import React from 'react';
import {Linking,Platform,Text,View} from 'react-native';
import {useRouter} from 'expo-router';
import {Bell,Settings} from 'lucide-react-native';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {NativeGroupedList} from '../src/ui/NativeGroupedList';
import {ListSection,ListRow} from '../src/ui/SharedList';
import {colors,spacing,sectionStackGap} from '../src/ui/tokens';
import {useAppearance} from '../src/ui/appearance';

/** Full-page Notifications settings. There is no expo-notifications package or
 * scheduling backend in this Lab, so no fake reminder switches or times appear.
 * Native iOS Settings remains the owner of actual notification permissions.
 */
export default function NotificationsPage(){
 useAppearance();
 const router=useRouter();
 const openSettings=()=>{void Linking.openSettings().catch(()=>{});};
 const back=()=>router.canGoBack()?router.back():router.replace('/settings-hub');
 const rows=[
  {key:'system',title:'iOS Notification Permissions',
   subtitle:'Managed by iOS Settings',Icon:Settings,onPress:openSettings},
  {key:'examples',title:'Lab Example Messages',
   subtitle:'Local examples only · no push delivery',Icon:Bell,
   onPress:()=>router.push('/notification-examples')}
 ];
 const native=Platform.OS==='ios';
 return <Shell active="/notifications" scrollContent={!native}
  nativeScrollUnderHeader={native} stickyHeader={progress=><PageHeader title="Notifications" progress={progress}
   backPreviewLabel="Settings" onBack={back}/>}>
  {native?<NativeGroupedList sections={[
   {key:'permissions',title:'Notification Settings',rows},
   {key:'meal-times',title:'Meal Time Reminders',rows:[],
    emptyMessage:'Reminder scheduling is not connected in this Lab. No active meal-time switches or scheduled times are presented.'},
   {key:'other-alerts',title:'Other Alerts',rows:[],
    emptyMessage:'No Recent Logs, Warnings, Calibrated Energy and Fasting reminders require real scheduling and capability support before they can be enabled.'}
  ]}/>:
  <View style={{gap:sectionStackGap}}>
   <ListSection title="Notification Settings">
    {rows.map((row,i)=><ListRow key={row.key} index={i} label={row.title}
     subtitle={row.subtitle} Icon={row.Icon} onPress={row.onPress}/>)}
   </ListSection>
   <Text style={{color:colors.muted,fontSize:14,lineHeight:21}}>
    Meal Time Reminders and other alerts are not scheduled in this Lab. No reminder switches are enabled.
   </Text>
  </View>}
 </Shell>;
}
