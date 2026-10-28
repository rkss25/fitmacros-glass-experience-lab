import {useAppearance} from '../src/ui/appearance';
import React,{useEffect} from 'react';
import {useRouter} from 'expo-router';
import {ActivityIndicator,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Logo} from '../src/ui/Shell';
import {Button} from '../src/ui/kit';
import {colors,spacing,typography} from '../src/ui/tokens';
export default function Welcome(){
 useAppearance();
 const {hydrated,state,enterDemo,startOnboarding,storageError}=useDemo();
 const router=useRouter(),{width}=useWindowDimensions();
 useEffect(()=>{if(hydrated&&state.mode==='active')router.replace('/today');
  if(hydrated&&state.mode==='onboarding')router.replace('/onboarding');
 },[hydrated,state.mode,router]);
 if(!hydrated||state.mode!=='welcome')return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:colors.canvas}}>
  <ActivityIndicator color={colors.accent}/></View>;
 return <View style={{flex:1,backgroundColor:colors.canvas,justifyContent:'center',alignItems:'center',paddingHorizontal:spacing.screen}}>
  <View style={{width:'100%',maxWidth:450,padding:width<400?spacing.xl:spacing.xxl,
   borderRadius:25,backgroundColor:colors.paper,gap:spacing.md}}>
   <Logo/>
   <Text style={{fontSize:typography.display,fontWeight:'700',letterSpacing:-1.4,lineHeight:41,
    color:colors.ink,marginTop:spacing.xl,marginBottom:3}}>Food tracking, made simple.</Text>
   <Text style={{fontSize:typography.body,lineHeight:23,color:colors.muted,marginBottom:spacing.lg}}>
    Log meals, follow your nutrients, and see progress in one quiet place.
   </Text>
   <Button title="Continue as Demo User" testID="demo-enter" onPress={()=>{enterDemo();router.replace('/today');}}/>
   <Button title="Test Onboarding" kind="secondary" testID="onboarding-enter"
    onPress={()=>{startOnboarding();router.push('/onboarding');}}/>
   <Text style={{fontSize:typography.caption,color:colors.quiet,textAlign:'center',marginTop:14}}>
    Private, on-device demo · No sign-in required
   </Text>
   {storageError&&<Text accessibilityRole="alert" style={{fontSize:typography.caption,color:colors.danger}}>{storageError}</Text>}
  </View>
 </View>;
}
