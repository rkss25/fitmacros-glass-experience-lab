import React,{useLayoutEffect} from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {usePathname} from 'expo-router';
import {useAppearance} from '../../src/ui/appearance';
import {accentColorForAppearance} from '../../src/ui/tokens';
import {setBottomTaskTabHidden,useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** The SwiftUI/UITabBar accent is a dynamic native color. Unlike a JS palette
 * string, it resolves correctly while iOS changes Liquid Glass appearance.
 * Plus is the genuine iOS Search-role system tab with SF Plus artwork,
 * not an overlay or a request for Apple's automatic search field.
 */
const nativeAccent=DynamicColorIOS({
 light:accentColorForAppearance(false),dark:accentColorForAppearance(true)
});
// Stable shared lifecycle token; tabPress fires BEFORE the native tab
// navigator dispatches navigation, so the bar can hide before Log Food mounts.
const logSearchEntryToken=Symbol('log-food-native-search-entry');
/** The approved Log Food composer is a full-screen task, not a second
 * native search header. Hide native tab chrome once that task is visible.
 * The native Search-role control still owns the original touch interaction.
 */
export default function NativeMainTabLayout(){
 useAppearance(); // Palette changes re-render the native system tint.
 const taskPresented=useBottomTaskTabHidden();
 const pathname=usePathname();
 // One visibility owner. The Search-role tabPress requests hiding ahead
 // of the JS route dispatch; route reconciliation maintains that same token
 // during deep links/back, rather than supplying a competing hidden prop.
 const fullScreenFoodSearch=pathname==='/log';
 useLayoutEffect(()=>{
  setBottomTaskTabHidden(logSearchEntryToken,fullScreenFoodSearch);
 },[fullScreenFoodSearch]);
 // Never leak a hidden tab bar if the entire main navigator unmounts.
 useLayoutEffect(()=>()=>setBottomTaskTabHidden(logSearchEntryToken,false),[]);
 // The system owns tabbar disappearance, with one Boolean and no second
 // JS hide animation. The bottom dock reveals after native settling.
 return <NativeTabs tintColor={nativeAccent} minimizeBehavior="never"
  disableHiddenAnimation hidden={taskPresented}>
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
  <NativeTabs.Trigger name="log" role="search" accessibilityLabel="Search food" testID="today-log-food"
   listeners={{tabPress:()=>setBottomTaskTabHidden(logSearchEntryToken,true)}}>
   <NativeTabs.Trigger.Icon sf="plus" selectedColor={nativeAccent} renderingMode="template"/>
   <NativeTabs.Trigger.Label hidden/>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
