import React from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {useAppearance} from '../../src/ui/appearance';
import {accentColorForAppearance} from '../../src/ui/tokens';

const nativeAccent=DynamicColorIOS({
 light:accentColorForAppearance(false),dark:accentColorForAppearance(true)
});
/** One Apple-owned bar. The ordinary center action route restores the
 * previous content tab before LoggingProvider presents its FixedModal. */
export default function NativeMainTabLayout(){
 useAppearance();
 return <NativeTabs tintColor={nativeAccent} minimizeBehavior="never">
  <NativeTabs.Trigger name="today">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/notebook-pen.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Logs</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="insights">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/bar-chart-3.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="log" accessibilityLabel="Log Food" testID="today-log-food">
   <NativeTabs.Trigger.Icon sf="plus" renderingMode="template"/>
   <NativeTabs.Trigger.Label hidden/>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="outlook">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/file-sliders.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Outlook</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="library">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/book-open.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Library</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
