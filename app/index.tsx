import {useAppearance} from '../src/ui/appearance';
import React,{useEffect,useState} from 'react';
import {useRouter} from 'expo-router';
import {ActivityIndicator,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Logo} from '../src/ui/Shell';
import {Button} from '../src/ui/kit';
import {useDurableAction} from '../src/ui/useDurableAction';
import {colors,spacing} from '../src/ui/tokens';
export default function Welcome(){
 useAppearance();
 const {hydrated,state,enterDemo,startOnboarding,storageError}=useDemo();
 const router=useRouter(),{width}=useWindowDimensions();
 const action=useDurableAction();
 const [error,setError]=useState('');
 const enter=async(operation:()=>Promise<void>)=>{
  if(action.isPending())return;
  setError('');
  try{await action.run(operation);}catch{setError('Could not save your choice. Please try again.');}
 };
 useEffect(()=>{if(hydrated&&state.mode==='active')router.replace('/today');
  if(hydrated&&state.mode==='onboarding')router.replace('/onboarding');
 },[hydrated,state.mode,router]);
 if(!hydrated||state.mode!=='welcome')return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:colors.canvas}}>
  <ActivityIndicator color={colors.accent}/></View>;
 return <View style={{flex:1,backgroundColor:colors.canvas,justifyContent:'center',alignItems:'center',paddingHorizontal:spacing.screen}}>
  <View style={{width:'100%',maxWidth:450,padding:width<400?spacing.xl:spacing.xxl,
   borderRadius:25,backgroundColor:colors.paper,gap:spacing.md}}>
   <Logo/>
   <Text style={{fontSize:34,fontWeight:'700',letterSpacing:-1.4,lineHeight:41,
    color:colors.ink,marginTop:spacing.xl,marginBottom:3}}>Food tracking, made simple.</Text>
   <Text style={{fontSize:15,lineHeight:23,color:colors.muted,marginBottom:spacing.lg}}>
    Log meals, follow your nutrients, and see progress in one quiet place.
   </Text>
   <Button title="Continue as Demo User" testID="demo-enter" disabled={action.pending} onPress={()=>void enter(enterDemo)}/>
   <Button title="Test Onboarding" kind="secondary" testID="onboarding-enter"
    disabled={action.pending} onPress={()=>void enter(startOnboarding)}/>
   <Text style={{fontSize:12,color:colors.quiet,textAlign:'center',marginTop:14}}>
    Private, on-device demo · No sign-in required
   </Text>
   {(error||storageError)&&<Text accessibilityRole="alert" style={{fontSize:12,color:colors.danger}}>{error||storageError}</Text>}
  </View>
 </View>;
}
