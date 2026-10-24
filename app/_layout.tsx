import React from 'react';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {DemoProvider} from '../src/data/demo';
import {AppearanceProvider,useAppearance} from '../src/ui/appearance';
import {NavMotionProvider} from '../src/ui/Shell';
import {LoggingProvider} from '../src/ui/LoggingModal';
function Routes(){
 const {isDark}=useAppearance();
 return <DemoProvider><LoggingProvider><NavMotionProvider><StatusBar style={isDark?'light':'dark'}/>
  <Stack screenOptions={{headerShown:false,animation:'fade'}}>
   <Stack.Screen name="metric" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="food-log" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="manual" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="settings" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="profile" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="goals" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="appearance" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="pages" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="resources" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="about" options={{animation:'slide_from_right'}}/>
  </Stack>
 </NavMotionProvider></LoggingProvider></DemoProvider>;
}
export default function RootLayout(){
 return <SafeAreaProvider><AppearanceProvider><Routes/></AppearanceProvider></SafeAreaProvider>;
}
