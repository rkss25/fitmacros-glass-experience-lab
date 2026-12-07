import React from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {useLogging} from '../../src/ui/LoggingModal';
import {useAppearance} from '../../src/ui/appearance';
import {accentColorForAppearance} from '../../src/ui/tokens';

const nativeAccent=DynamicColorIOS({
 light:accentColorForAppearance(false),dark:accentColorForAppearance(true)
});
/** Apple owns the four-tab capsule and trailing prominent Plus. SDK 58.0.28
 * emits tabPress for prevented native selection without changing tabs. */
export default function NativeMainTabLayout(){
 useAppearance();
 const logging=useLogging();
 return <NativeTabs tintColor={nativeAccent} minimizeBehavior="never">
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
  <NativeTabs.Trigger name="outlook">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/file-sliders.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Outlook</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="log" prominent disabled accessibilityLabel="Log Food" testID="today-log-food"
   listeners={{tabPress:()=>logging.open()}}>
   <NativeTabs.Trigger.Icon sf="plus" renderingMode="template"/>
   <NativeTabs.Trigger.Label hidden/>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
