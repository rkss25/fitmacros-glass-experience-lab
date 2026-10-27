import React from 'react';
import {Platform} from 'react-native';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {DemoProvider} from '../src/data/demo';
import {AppearanceProvider,useAppearance} from '../src/ui/appearance';
import {NavMotionProvider} from '../src/ui/Shell';
import {LoggingProvider} from '../src/ui/LoggingModal';
// Native bottom destinations do not cross-fade whole pages; detailed routes retain a short push.
const detailTransition=Platform.OS==='ios'?{animation:'simple_push' as const,animationDuration:290}:{animation:'slide_from_right' as const};
function Routes(){
 const {isDark}=useAppearance();
 return <DemoProvider><LoggingProvider><NavMotionProvider><StatusBar style={isDark?'light':'dark'}/>
  <Stack screenOptions={{headerShown:false,animation:Platform.OS==='ios'?'none':'fade'}}>
   <Stack.Screen name="metric" options={detailTransition}/>
   <Stack.Screen name="food-log" options={detailTransition}/>
   <Stack.Screen name="manual" options={detailTransition}/>
   <Stack.Screen name="settings" options={detailTransition}/>
   <Stack.Screen name="profile" options={detailTransition}/>
   <Stack.Screen name="goals" options={detailTransition}/>
   <Stack.Screen name="appearance" options={detailTransition}/>
   <Stack.Screen name="pages" options={detailTransition}/>
   <Stack.Screen name="resources" options={detailTransition}/>
   <Stack.Screen name="about" options={detailTransition}/>
   <Stack.Screen name="native-glass-pilot" options={detailTransition}/>
  </Stack>
 </NavMotionProvider></LoggingProvider></DemoProvider>;
}
export default function RootLayout(){
 return <SafeAreaProvider>{Platform.OS==='ios'?
  <GestureHandlerRootView style={{flex:1}}><AppearanceProvider><Routes/></AppearanceProvider></GestureHandlerRootView>:
  <AppearanceProvider><Routes/></AppearanceProvider>}</SafeAreaProvider>;
}
