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
import {transitions} from '../src/ui/interactionMotion';
// Main tabs retain their own interaction; every secondary page shares the same push/pop.

function Routes(){
 const {isDark}=useAppearance();
 return <DemoProvider><LoggingProvider><NavMotionProvider><StatusBar style={isDark?'light':'dark'}/>
  <Stack screenOptions={{headerShown:false,
   contentStyle:{backgroundColor:isDark?'#000000':'#F2F2F6'},
   animation:Platform.OS==='ios'?'none':'fade'}}>
   <Stack.Screen name="(main)" options={{headerShown:false}}/>
   <Stack.Screen name="metric" options={transitions.detailPage}/>
   <Stack.Screen name="food-log" options={transitions.detailPage}/>
   <Stack.Screen name="log-entry" options={{...transitions.detailPage,gestureEnabled:false}}/>
   <Stack.Screen name="manual" options={transitions.detailPage}/>
   <Stack.Screen name="simulator" options={transitions.detailPage}/>
   <Stack.Screen name="outlook" options={transitions.detailPage}/>
   <Stack.Screen name="settings" options={transitions.detailPage}/>
   <Stack.Screen name="settings-hub" options={transitions.detailPage}/>
   <Stack.Screen name="notifications" options={transitions.detailPage}/>
   <Stack.Screen name="notification-examples" options={transitions.detailPage}/>
   <Stack.Screen name="profile" options={transitions.detailPage}/>
   <Stack.Screen name="library/[category]" options={transitions.detailPage}/>
   <Stack.Screen name="goals" options={transitions.detailPage}/>
   <Stack.Screen name="appearance" options={transitions.detailPage}/>
   <Stack.Screen name="pages" options={transitions.detailPage}/>
   <Stack.Screen name="resources" options={transitions.detailPage}/>
   <Stack.Screen name="about" options={transitions.detailPage}/>
  </Stack>
 </NavMotionProvider></LoggingProvider></DemoProvider>;
}
export default function RootLayout(){
 return <SafeAreaProvider>{Platform.OS==='ios'?
  <GestureHandlerRootView style={{flex:1}}><AppearanceProvider><Routes/></AppearanceProvider></GestureHandlerRootView>:
  <AppearanceProvider><Routes/></AppearanceProvider>}</SafeAreaProvider>;
}
