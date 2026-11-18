import React from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {usePathname} from 'expo-router';
import {useAppearance} from '../../src/ui/appearance';
import {accentColorForAppearance} from '../../src/ui/tokens';
import {useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** The SwiftUI/UITabBar accent is a dynamic native color. Unlike a JS palette
 * string, it resolves correctly while iOS changes Liquid Glass appearance.
 * Plus is the genuine iOS Search-role system tab with SF Plus artwork,
 * not an overlay or a request for Apple's automatic search field.
 */
const nativeAccent=DynamicColorIOS({
 light:accentColorForAppearance(false),dark:accentColorForAppearance(true)
});
/** The approved Log Food composer is a full-screen task, not a second
 * native search header. Hide native tab chrome once that task is visible.
 * The native Search-role control still owns the original touch interaction.
 */
export default function NativeMainTabLayout(){
 useAppearance(); // Palette changes re-render the native system tint.
 const taskPresented=useBottomTaskTabHidden();
 const pathname=usePathname();
 // Only the approved full-screen Log Food destination temporarily conceals
 // the native bar; direct Add Food continues to be owned by the root Stack.
 const fullScreenFoodSearch=pathname==='/log';
 // Hide immediately: otherwise native tab-bar motion competes with the
 // full-screen task's first frame during Search-role activation and dismissal.
 return <NativeTabs tintColor={nativeAccent} minimizeBehavior="never"
  disableHiddenAnimation hidden={taskPresented||fullScreenFoodSearch}>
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
   <NativeTabs.Trigger.Icon sf="plus" selectedColor={nativeAccent}/>
   <NativeTabs.Trigger.Label hidden/>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
