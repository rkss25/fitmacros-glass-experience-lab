import React from 'react';
import {Platform} from 'react-native';
import {Stack} from 'expo-router';
import {NativeTabs} from 'expo-router/unstable-native-tabs';
import {useAppearance} from '../../src/ui/appearance';
import {colors} from '../../src/ui/tokens';

/** Isolated iOS system-tab optics pilot, not the production navigation.
 * Do not reproduce native selection with manually animated overlays.
 * Four destinations live in native UITabBarController. The separate Plus
 * remains in the real app until genuine system-tabs integration is proven.
 */
export default function NativeSystemTabsPilotLayout(){
 useAppearance();
 if(Platform.OS!=='ios')return <Stack screenOptions={{headerShown:false}}/>;
 return <NativeTabs tintColor={colors.accent} minimizeBehavior="never">
  <NativeTabs.Trigger name="index">
   <NativeTabs.Trigger.Icon sf="square.and.pencil"/>
   <NativeTabs.Trigger.Label>Logs</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="insights">
   <NativeTabs.Trigger.Icon sf="chart.bar.xaxis"/>
   <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="library">
   <NativeTabs.Trigger.Icon sf="books.vertical"/>
   <NativeTabs.Trigger.Label>Library</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="simulator">
   <NativeTabs.Trigger.Icon sf="slider.horizontal.3"/>
   <NativeTabs.Trigger.Label>Simulator</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
