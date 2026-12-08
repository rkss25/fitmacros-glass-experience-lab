import React,{useMemo} from 'react';
import {Platform} from 'react-native';
import {DarkTheme,DefaultTheme,Stack,ThemeProvider} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {CatalogProvider} from '../src/data/catalogBinding';
import {DemoProvider} from '../src/data/demo';
import {DemoStorageGate} from '../src/ui/DemoStorageGate';
import {AppearanceProvider,useAppearance} from '../src/ui/appearance';
import {NavMotionProvider} from '../src/ui/Shell';
import {LoggingProvider} from '../src/ui/LoggingModal';
import {ToastMaster} from '../src/ui/ToastMaster';
import {transitions} from '../src/ui/interactionMotion';
import {navigationCanvasColor} from '../src/ui/tokens';
// Main tabs retain their own interaction; every secondary page shares the same push/pop.

function Routes(){
 const {isDark}=useAppearance();
 // The native navigator and app content must never reveal different scene colors.
 // Expo Router's ThemeProvider also coordinates UIKit/Liquid Glass during tab changes.
 const navigationSurface=navigationCanvasColor(isDark);
 const navigationTheme=useMemo(()=>{
  const base=isDark?DarkTheme:DefaultTheme;
  return {...base,colors:{...base.colors,background:navigationSurface,card:navigationSurface}};
 },[isDark,navigationSurface]);
 return <ThemeProvider value={navigationTheme}><CatalogProvider><DemoProvider><DemoStorageGate><NavMotionProvider><LoggingProvider><StatusBar style={isDark?'light':'dark'}/>
  <Stack screenOptions={{headerShown:false,...transitions.detailPage,
   contentStyle:{backgroundColor:navigationSurface}}}>
   <Stack.Screen name="(main)" options={transitions.tabRoot}/>
   <Stack.Screen name="metric"/>
   <Stack.Screen name="food-log"/>
   <Stack.Screen name="recipe/[id]"/>
   <Stack.Screen name="log-entry" options={{animation:'none',gestureEnabled:false}}/>
   <Stack.Screen name="manual"/>
   <Stack.Screen name="simulator"/>
   <Stack.Screen name="settings"/>
   <Stack.Screen name="settings-hub"/>
   <Stack.Screen name="notifications"/>
   <Stack.Screen name="notification-examples"/>
   <Stack.Screen name="profile"/>
   <Stack.Screen name="library/[category]"/>
   <Stack.Screen name="goals"/>
   <Stack.Screen name="appearance"/>
   <Stack.Screen name="pages"/>
   <Stack.Screen name="resources"/>
   <Stack.Screen name="about"/>
  </Stack>
   <ToastMaster/>
 </LoggingProvider></NavMotionProvider></DemoStorageGate></DemoProvider></CatalogProvider></ThemeProvider>;
}
export default function RootLayout(){
 return <SafeAreaProvider>{Platform.OS==='ios'?
  <GestureHandlerRootView style={{flex:1}}><AppearanceProvider><Routes/></AppearanceProvider></GestureHandlerRootView>:
  <AppearanceProvider><Routes/></AppearanceProvider>}</SafeAreaProvider>;
}
