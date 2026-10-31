import React from 'react';
import {Redirect} from 'expo-router';

/** Safety-only route: the native prominent Log Food action is disabled for
 * selection and opens the existing LoggingProvider modal via tabPress.
 * Programmatic navigation to this URL returns to the main Logs destination.
 */
export default function LogFoodActionRoute(){
 return <Redirect href="/today"/>;
}
