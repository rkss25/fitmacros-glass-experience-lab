import React from 'react';
import {LoggingPage,useLogging} from './LoggingModal';
import {Shell} from './Shell';
import {PageHeader} from './PageHeader';

/** The one approved full-page Log Food experience for native Search-tab Plus
 * and all non-tab Add Food actions. Owns no duplicate logging state/input.
 * Header, search dock, keyboard and save continue through shared owners. */
export default function LogFoodScreen(){
 const {pageTitle,savePage,saveDisabled,requestClose}=useLogging();
 return <Shell active="/log-entry" scrollContent={false} fullScreenTask
  stickyHeader={progress=><PageHeader title={pageTitle} progress={progress}
   mainShellChrome
   backPreviewLabel="Logs" onBack={requestClose}
   action={savePage?{label:'Save',icon:'check',onPress:savePage,disabled:saveDisabled}:undefined}/>}>
  <LoggingPage/>
 </Shell>;
}
