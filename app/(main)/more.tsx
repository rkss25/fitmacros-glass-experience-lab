import React from 'react';
import {useRouter} from 'expo-router';
import {Shell,ScreenHeader} from '../../src/ui/Shell';
import {MoreSheetContent} from '../../src/ui/MoreSheetContent';

/** More is a real destination instead of an embedded native bottom sheet. */
export default function More(){
 const router=useRouter();
 return <Shell active="/more" stickyHeader={progress=><ScreenHeader
  route="/more" title="More" subtitle="Settings & Tools" progress={progress}/>}>
  <MoreSheetContent onNavigate={route=>router.push(route)}/>
 </Shell>;
}
