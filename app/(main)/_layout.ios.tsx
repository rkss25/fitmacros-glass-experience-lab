import React from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {useAppearance} from '../../src/ui/appearance';
import {useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** The SwiftUI/UITabBar accent is a dynamic native color. Unlike a JS palette
 * string, it resolves correctly while iOS changes Liquid Glass appearance.
 * Plus remains a genuine prominent system item, never a custom overlay.
 */
const nativeAccent=DynamicColorIOS({light:'#007AFF',dark:'#0A84FF'});
const restingPlusGlyph=DynamicColorIOS({light:'#3C3C43',dark:'#F2F2F7'});
/** The three destinations share Apple's tab capsule; on iOS 27/Xcode 27 the
 * prominent Log action has its own system-managed Liquid Glass surface.
 * Never position a Plus overlay above the native bar. */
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
  <NativeTabs.Trigger name="log" prominent accessibilityLabel="Log food" testID="today-log-food">
   <NativeTabs.Trigger.Icon sf={{default:'plus',selected:'plus'}} color={restingPlusGlyph} selectedColor={nativeAccent}/>
   <NativeTabs.Trigger.Label hidden/>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
