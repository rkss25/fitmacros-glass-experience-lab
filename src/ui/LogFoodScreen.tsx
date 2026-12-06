import React from 'react';
import {LoggingPage,useLogging} from './LoggingModal';
import {Shell} from './Shell';
import {PageHeader} from './PageHeader';

/** Explicit Add Food retains the existing page. The center Plus uses
 * the same LoggingProvider content inside the shared FixedModal. */
export default function LogFoodScreen(){
 const {pageTitle,requestClose}=useLogging();
 return <Shell active="/log-entry" scrollContent={false} fullScreenTask
  stickyHeader={progress=><PageHeader title={pageTitle} progress={progress}
   mainShellChrome
   backPreviewLabel="Logs" onBack={requestClose}/>}>
  <LoggingPage/>
 </Shell>;
}
