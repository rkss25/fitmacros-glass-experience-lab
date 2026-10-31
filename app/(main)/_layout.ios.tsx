import React from 'react';
import {NativeTabs} from 'expo-router/native-tabs';
import {useLogging} from '../../src/ui/LoggingModal';

// The four destinations are native tabs; Log Food is a detached glass action.
const navBlue='#007AFF';
export default function NativeMainTabLayout(){
 const logging=useLogging();
 return <NativeTabs tintColor={navBlue} minimizeBehavior="never" hidden={logging.isOpen}>
  <NativeTabs.Trigger name="today">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/notebook-pen.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Logs</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="insights">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/bar-chart-3.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="library">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/book-open.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Library</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="more">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/menu.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>More</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
