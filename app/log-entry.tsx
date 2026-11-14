import React from 'react';
import {LoggingPage,useLogging} from '../src/ui/LoggingModal';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';

/** One real full-page Plus route, while the existing provider owns logging state. */
export default function LogEntryRoute(){
 const {pageTitle,savePage,requestClose}=useLogging();
 return <Shell active="/log-entry" scrollContent={false}
  stickyHeader={progress=><PageHeader title={pageTitle} progress={progress}
   backPreviewLabel="Logs" onBack={requestClose}
   action={savePage?{label:'Save',onPress:savePage}:undefined}/>}>
  <LoggingPage/>
 </Shell>;
}
