import React,{useEffect} from 'react';
import {useRouter} from 'expo-router';
import {ActivityIndicator,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Logo} from '../src/ui/Shell';
import {Button} from '../src/ui/kit';
import {colors} from '../src/ui/tokens';
export default function Welcome(){
 const {hydrated,state,enterDemo,startOnboarding,storageError}=useDemo();
 const router=useRouter(),{width}=useWindowDimensions();
 useEffect(()=>{if(hydrated&&state.mode==='active')router.replace('/today');
  if(hydrated&&state.mode==='onboarding')router.replace('/onboarding');
 },[hydrated,state.mode,router]);
 if(!hydrated||state.mode!=='welcome')return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:'#F6F7F8'}}>
  <ActivityIndicator color={colors.forest}/></View>;
 return <View style={{flex:1,backgroundColor:'#F6F7F8',justifyContent:'center',alignItems:'center',paddingHorizontal:21}}>
  <View style={{width:'100%',maxWidth:450,padding:width<400?24:32,
   borderRadius:25,backgroundColor:'#FFFFFF',gap:12}}>
   <Logo/>
   <Text style={{fontSize:34,fontWeight:'700',letterSpacing:-1.4,lineHeight:41,
    color:colors.ink,marginTop:23,marginBottom:3}}>Food tracking, made simple.</Text>
   <Text style={{fontSize:15,lineHeight:23,color:colors.muted,marginBottom:18}}>
    Log meals, follow your nutrients, and see progress in one quiet place.
   </Text>
   <Button title="Continue as Demo User" testID="demo-enter" onPress={()=>{enterDemo();router.replace('/today');}}/>
   <Button title="Test Onboarding" kind="secondary" testID="onboarding-enter"
    onPress={()=>{startOnboarding();router.push('/onboarding');}}/>
   <Text style={{fontSize:12,color:colors.quiet,textAlign:'center',marginTop:14}}>
    Private, on-device demo · No sign-in required
   </Text>
   {storageError&&<Text accessibilityRole="alert" style={{fontSize:12,color:colors.danger}}>{storageError}</Text>}
  </View>
 </View>;
}
