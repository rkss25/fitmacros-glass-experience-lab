import React from 'react';
import {View} from 'react-native';
import {NativeTabs} from 'expo-router/unstable-native-tabs';
import {Plus} from 'lucide-react-native';
import {useLogging} from '../../src/ui/LoggingModal';
import {LiquidPlusAction} from '../../src/ui/LiquidPlusAction';
import {colors} from '../../src/ui/tokens';

/** UIKit owns the iOS selection glass, shape, refraction and movement.
 * Never add a custom moving GlassView or JS spring above this native bar.
 * Lucide template-image glyphs preserve the four original icon identities.
 * The four existing URLs and the independent log-food action are preserved.
 */
function LogFoodAccessory(){
 const logging=useLogging();
 const placement=NativeTabs.BottomAccessory.usePlacement();
 return <View pointerEvents="box-none" style={{
  height:placement==='inline'?66:68,
  width:'100%',justifyContent:'center',alignItems:'flex-end',
  paddingRight:12,backgroundColor:'transparent'
 }}>
  <LiquidPlusAction testID="today-log-food" label="Log food" size={62}
   onPress={()=>logging.open()}>
   <Plus size={30} strokeWidth={2.8} color="#FFFFFF"/>
  </LiquidPlusAction>
 </View>;
}

export default function NativeMainTabLayout(){
 return <NativeTabs tintColor={colors.accent} minimizeBehavior="never">
  <NativeTabs.BottomAccessory>
   <LogFoodAccessory/>
  </NativeTabs.BottomAccessory>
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
