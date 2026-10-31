import React from 'react';
import {useWindowDimensions} from 'react-native';
import {hasNativeCompactBottomChrome} from '../../src/ui/NativeDetachedLogAction';
import {NativeTabs} from 'expo-router/native-tabs';
import {colors} from '../../src/ui/tokens';

/** iOS 27 SDK 58: only the four real destinations belong to NativeTabs.
 * The four routes remain native even when a supported compact iPhone mounts
 * the independent UIKit bottom chrome (4-item UITabBar + tinted glass Plus).
 * On wider iOS and unrebuilt native installs, system NativeTabs stays visible.
 */
export default function NativeMainTabLayout(){
 const {width}=useWindowDimensions();
 const nativeChrome=hasNativeCompactBottomChrome&&width<600;
 return <NativeTabs tintColor={colors.accent} minimizeBehavior="never" hidden={nativeChrome}>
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
