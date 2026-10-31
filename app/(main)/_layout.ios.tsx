import React from 'react';
import {NativeTabs} from 'expo-router/native-tabs';
import {useLogging} from '../../src/ui/LoggingModal';
import {useAppearance} from '../../src/ui/appearance';

/** One Apple-owned native Liquid Glass tab bar: no split UIKit chrome or detached button. */
export default function NativeMainTabLayout(){
 const logging=useLogging();
 const {isDark}=useAppearance();
 const neutralTint=isDark?'#F6F6F7':'#000000';
 return <NativeTabs tintColor={neutralTint} minimizeBehavior="never" hidden={logging.isOpen}>
  <NativeTabs.Trigger name="today">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/notebook-pen.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Logs</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="insights">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/bar-chart-3.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="log" accessibilityLabel="Log food" testID="today-log-food">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/plus.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label hidden>Log Food</NativeTabs.Trigger.Label>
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
