import React from 'react';
import {Stack} from 'expo-router';

/** NativeTabs requires an inner Stack for Apple's large title and toolbar.
 * Title/actions are supplied by the ScreenHeader shared native owner.
 */
export default function InsightsTabStack(){
 return <Stack screenOptions={{headerShown:true,headerLargeTitle:true}}>
  <Stack.Screen name="index" options={{title:'Insights',headerShown:true}}/>
 </Stack>;
}
