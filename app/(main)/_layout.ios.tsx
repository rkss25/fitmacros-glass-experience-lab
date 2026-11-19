import React,{useLayoutEffect} from 'react';
import {DynamicColorIOS} from 'react-native';
import {NativeTabs} from 'expo-router/native-tabs';
import {usePathname} from 'expo-router';
import {useAppearance} from '../../src/ui/appearance';
import {accentColorForAppearance} from '../../src/ui/tokens';
import {bottomTaskTabChromeHidden,setBottomTaskTabHidden,useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** The SwiftUI/UITabBar accent is a dynamic native color. Unlike a JS palette
 * string, it resolves correctly while iOS changes Liquid Glass appearance.
 * Plus is the genuine iOS Search-role system tab with SF Plus artwork,
 * not an overlay or a request for Apple's automatic search field.
 */
const nativeAccent=DynamicColorIOS({
 light:accentColorForAppearance(false),dark:accentColorForAppearance(true)
});
// One-shot pre-entry intent. Native tab selection cannot be suspended by a
// tabPress listener, so the route also supplies the hidden prop at render.
const logSearchEntryToken=Symbol('log-food-native-search-entry');
/** The approved Log Food composer is a full-screen task, not a second
 * native search header. Hide native tab chrome once that task is visible.
 * The native Search-role control still owns the original touch interaction.
 */
export default function NativeMainTabLayout(){
 useAppearance(); // Palette changes re-render the native system tint.
 const entryRequested=useBottomTaskTabHidden();
 const pathname=usePathname();
 // One final visibility decision in this navigator render. The Plus press
 // requests early hiding; a direct/deep-linked /log also hides the bar on
 // its FIRST render instead of waiting for a post-navigation layout effect.
 const taskPresented=bottomTaskTabChromeHidden(pathname,entryRequested);
 // The pre-entry intent is one-shot. Once the route owns visibility, clear
 // it while /log keeps the bar hidden. Back navigation then restores tabs
 // without a stale request that could delay their return.
 useLayoutEffect(()=>{
  if(pathname==='/log'&&entryRequested){
   setBottomTaskTabHidden(logSearchEntryToken,false);
  }
 },[pathname,entryRequested]);
 // Never leak a hidden tab bar if the entire main navigator unmounts.
 useLayoutEffect(()=>()=>setBottomTaskTabHidden(logSearchEntryToken,false),[]);
 // The system owns tabbar disappearance. The route and pre-entry signal
 // resolve through ONE hidden prop with no delayed reveal or second animation.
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
