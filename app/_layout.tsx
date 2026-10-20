import React from 'react';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {DemoProvider} from '../src/data/demo';
import {NavMotionProvider} from '../src/ui/Shell';
import {LoggingProvider} from '../src/ui/LoggingModal';
export default function RootLayout(){
 return <SafeAreaProvider><DemoProvider><LoggingProvider><NavMotionProvider><StatusBar style="dark"/>
  <Stack screenOptions={{headerShown:false,animation:'fade'}}/>
 </NavMotionProvider></LoggingProvider></DemoProvider></SafeAreaProvider>;
}
