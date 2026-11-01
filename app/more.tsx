import React from 'react';
import {Redirect} from 'expo-router';
/** Compatibility for old deep links and historical shortcuts to More. */
export default function LegacyMore(){
 return <Redirect href="/settings-hub"/>;
}
