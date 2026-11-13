import React from 'react';
import {NativeTabs} from 'expo-router/native-tabs';
import {useAppearance} from '../../src/ui/appearance';
import {colors} from '../../src/ui/tokens';
import {useBottomTaskTabHidden} from '../../src/ui/modalChromeVisibility';

/** Four Apple-owned destinations. The detached Log action lives above this layout
 * in the shared persistent navigation owner, never as a fifth selected tab. */
export default function NativeMainTabLayout(){
 useAppearance(); // Palette changes re-render the native system tint.
 const taskPresented=useBottomTaskTabHidden();
 return <NativeTabs tintColor={colors.accent} minimizeBehavior="never" hidden={taskPresented}>
  <NativeTabs.Trigger name="today">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/notebook-pen.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Logs</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="insights">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/bar-chart-3.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="log" hidden>
   <NativeTabs.Trigger.Label hidden>Legacy Log route</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="library">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/book-open.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Library</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="outlook">
   <NativeTabs.Trigger.Icon src={require('../../assets/nav/sliders-horizontal.png')} renderingMode="template"/>
   <NativeTabs.Trigger.Label>Outlook</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
 </NativeTabs>;
}
