import React from 'react';
import {Redirect} from 'expo-router';

/** Preserve old /outlook links without a visible native tab. */
export default function OutlookRedirect(){
 return <Redirect href={{pathname:'/insights',params:{view:'simulator'}}}/>;
}
