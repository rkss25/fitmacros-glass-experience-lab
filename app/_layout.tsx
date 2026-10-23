import React from 'react';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {DemoProvider} from '../src/data/demo';
import {NavMotionProvider} from '../src/ui/Shell';
import {LoggingProvider} from '../src/ui/LoggingModal';
export default function RootLayout(){
 return <SafeAreaProvider><DemoProvider><LoggingProvider><NavMotionProvider><StatusBar style="dark"/>
  <Stack screenOptions={{headerShown:false,animation:'fade'}}>
   <Stack.Screen name="metric" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="food-log" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="manual" options={{animation:'slide_from_right'}}/>
   <Stack.Screen name="settings" options={{animation:'slide_from_right'}}/>
  </Stack>
 </NavMotionProvider></LoggingProvider></DemoProvider></SafeAreaProvider>;
}
