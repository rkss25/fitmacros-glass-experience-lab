import React from 'react';
import {NativeTabs} from 'expo-router/native-tabs';
import {useAppearance} from '../../src/ui/appearance';
import {colors} from '../../src/ui/tokens';
import {useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** One Apple-owned five-position Liquid Glass tab bar. The center Log action
 * returns to the last content tab rather than overlapping Outlook. */
export default function NativeMainTabLayout(){
 useAppearance(); // Palette changes re-render the native system tint.
 const taskPresented=useBottomTaskTabHidden();
 return <NativeTabs tintColor={colors.accent} minimizeBehavior="never" hidden={taskPresented}>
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
  <NativeTabs.Trigger name="outlook">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/sliders-horizontal.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Outlook</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
