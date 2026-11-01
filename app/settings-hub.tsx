import React from 'react';
import {useRouter} from 'expo-router';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {MoreSheetContent} from '../src/ui/MoreSheetContent';

/** The former More destination, now opened by Logs' dedicated Settings shortcut. */
export default function SettingsHub(){
 const router=useRouter();
 return <Shell active="/settings-hub" stickyHeader={progress=>
  <PageHeader title="Settings" progress={progress} backPreviewLabel="Logs"
   onBack={()=>router.canGoBack()?router.back():router.replace('/today')}/>}>
  <MoreSheetContent onNavigate={route=>router.push(route)}/>
 </Shell>;
}
