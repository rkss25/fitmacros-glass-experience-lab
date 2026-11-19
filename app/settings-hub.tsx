import React from 'react';
import {Platform} from 'react-native';
import {useRouter} from 'expo-router';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {MoreSheetContent,moreNavigationSections,type MoreDestination} from '../src/ui/MoreSheetContent';
import {NativeGroupedList} from '../src/ui/NativeGroupedList';
import {colors} from '../src/ui/tokens';

/** The former More destination, now opened by Logs' dedicated Settings shortcut. */
export default function SettingsHub(){
 const router=useRouter();
 const navigate=(route:MoreDestination)=>{
  router.push(route);
 };
 const native=Platform.OS==='ios';
 return <Shell active="/settings-hub" scrollContent={!native}
  nativeScrollUnderHeader={native} stickyHeader={progress=>
  <PageHeader title="Settings" progress={progress} backPreviewLabel="Logs"
   onBack={()=>router.canGoBack()?router.back():router.replace('/today')}/>}>
  {native?<NativeGroupedList sections={moreNavigationSections.map(section=>({
   key:section.key,title:section.title,
   rows:section.rows.map(row=>({
    key:row.route,title:row.title,subtitle:row.subtitle,
    Icon:row.Icon,iconColor:colors.ink,onPress:()=>navigate(row.route)
   }))
  }))}/>:<MoreSheetContent onNavigate={navigate}/>}
 </Shell>;
}
