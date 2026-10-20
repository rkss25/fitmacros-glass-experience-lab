import React from 'react';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {DemoProvider} from '../src/data/demo';
export default function RootLayout(){
 return <SafeAreaProvider><DemoProvider><StatusBar style="dark"/>
  <Stack screenOptions={{headerShown:false,animation:'fade'}}/>
 </DemoProvider></SafeAreaProvider>;
}
