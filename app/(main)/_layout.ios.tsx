import React from 'react';
import {NativeTabs} from 'expo-router/native-tabs';
import {colors} from '../../src/ui/tokens';

/** iOS 27 SDK 58: only the four real destinations belong to NativeTabs.
 * The green Log Food action is an independent native glass floating button
 * mounted above the bar by NavMotionProvider, never a fifth tab/overlay bar.
 */
export default function NativeMainTabLayout(){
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
 </NativeTabs>;
}
