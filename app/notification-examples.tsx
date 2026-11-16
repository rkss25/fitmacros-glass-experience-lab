import React from 'react';
import {useRouter} from 'expo-router';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {NotificationExamples} from '../src/ui/NotificationExamples';

/** Keep the preexisting illustrative alerts separately from real settings. */
export default function NotificationExamplesPage(){
 const router=useRouter();
 return <Shell active="/notification-examples" stickyHeader={progress=>
  <PageHeader title="Lab Example Messages" progress={progress}
   backPreviewLabel="Notifications"
   onBack={()=>router.canGoBack()?router.back():router.replace('/notifications')}/>}>
  <NotificationExamples/>
 </Shell>;
}
