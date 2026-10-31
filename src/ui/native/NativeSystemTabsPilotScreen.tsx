import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {useRouter} from 'expo-router';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useAppearance} from '../appearance';
import {colors,spacing} from '../tokens';

export type NativePilotTab='Logs'|'Insights'|'Library'|'Simulator';

/** No domain state, no fake selector, no custom glass animation. This view
 * tests the native tab bar supplied by the surrounding Expo Router layout.
 */
export function NativeSystemTabsPilotScreen({tab}:{tab:NativePilotTab}){
 useAppearance();
 const router=useRouter();
 return <SafeAreaView edges={['top']} style={{flex:1,backgroundColor:colors.canvas}}>
  <View style={{flex:1,paddingHorizontal:spacing.screen,paddingTop:24,gap:18}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Exit native tabs pilot"
    testID="exit-native-tabs-pilot" onPress={()=>router.replace('/pages')}
    style={{minHeight:44,justifyContent:'center',alignSelf:'flex-start'}}>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.accent}}>Exit pilot</Text>
   </Pressable>
   <Text accessibilityRole="header" style={{fontSize:27,fontWeight:'700',color:colors.ink}}>
    {tab}
   </Text>
   <Text style={{fontSize:16,lineHeight:24,color:colors.ink}}>
    This is a real iOS system tab bar, not fitmacros' custom glass selector.
   </Text>
   <Text style={{fontSize:15,lineHeight:23,color:colors.muted}}>
    Compare a quick tap, a press-and-hold, a horizontal slide, and release.
    In both interactions, look for a horizontal pill with smoothly rounded ends
    and native Liquid Glass refraction.
   </Text>
   <Text style={{fontSize:14,lineHeight:21,color:colors.muted}}>
    Only the four tab destinations are represented here. This pilot does not
    change live routes, the separate Plus action, or your saved data. Matching
    the current capsule-plus placement remains a separate integration gate.
   </Text>
  </View>
 </SafeAreaView>;
}
