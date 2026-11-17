import React from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {useAppearance} from '../../src/ui/appearance';
import {useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** The SwiftUI/UITabBar accent is a dynamic native color. Unlike a JS palette
 * string, it resolves correctly while iOS changes Liquid Glass appearance.
 * Plus is a genuine UISearchTab with a custom plus symbol, not a fake button.
 * Native search activation owns selected tint and detached glass feedback.
 */
const nativeAccent=DynamicColorIOS({light:'#007AFF',dark:'#0A84FF'});
/** Native Search stays a real selected tab with an active header search field.
 * Disabling automatic search activation would break its iOS 27 separation. */
export default function NativeMainTabLayout(){
 useAppearance(); // Palette changes re-render the native system tint.
 const taskPresented=useBottomTaskTabHidden();
 return <NativeTabs tintColor={nativeAccent} minimizeBehavior="never" hidden={taskPresented}>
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
  <NativeTabs.Trigger name="log" role="search" accessibilityLabel="Search food" testID="today-log-food">
   <NativeTabs.Trigger.Icon sf="plus"/>
   <NativeTabs.Trigger.Label hidden/>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
