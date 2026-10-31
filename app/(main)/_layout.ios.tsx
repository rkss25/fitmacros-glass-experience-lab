import React from 'react';
import {NativeTabs} from 'expo-router/native-tabs';
import {useLogging} from '../../src/ui/LoggingModal';
import {colors} from '../../src/ui/tokens';

/** iOS 27 SDK 58: UIKit owns both the four-destination Liquid Glass selection
 * and the independent prominent Log Food action's glass surface. Disabled
 * selection still emits tabPress with isPrevented=true; the action never
 * enters navigation history or creates a second BottomAccessory row.
 */
export default function NativeMainTabLayout(){
 const logging=useLogging();
 return <NativeTabs tintColor={colors.accent} minimizeBehavior="never">
  <NativeTabs.Trigger name="today">
   <NativeTabs.Trigger.Icon src={require("../../assets/nav/notebook-pen.png")} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Logs</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="insights">
   <NativeTabs.Trigger.Icon src={require("../../assets/nav/bar-chart-3.png")} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="library">
   <NativeTabs.Trigger.Icon src={require("../../assets/nav/book-open.png")} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Library</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="simulator">
   <NativeTabs.Trigger.Icon src={require("../../assets/nav/file-sliders.png")} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Simulator</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="log-food-action" prominent disabled
   testID="today-log-food" accessibilityLabel="Log food"
   listeners={{tabPress:event=>{
    if(event.data.isPrevented)logging.open();
   }}}>
   <NativeTabs.Trigger.Icon src={require("../../assets/nav/plus-accent.png")} renderingMode="original"/>
   <NativeTabs.Trigger.Label hidden>Log food</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
