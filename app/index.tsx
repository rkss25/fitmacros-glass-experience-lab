import React,{useEffect} from 'react';
import {useRouter} from 'expo-router';
import {ActivityIndicator,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Logo} from '../src/ui/Shell';
import {Button} from '../src/ui/kit';
import {colors} from '../src/ui/tokens';
export default function Welcome(){
 const {hydrated,state,enterDemo,startOnboarding,storageError}=useDemo(),router=useRouter();
 const {width}=useWindowDimensions();
 useEffect(()=>{if(hydrated&&state.mode==='active')router.replace('/today');
  if(hydrated&&state.mode==='onboarding')router.replace('/onboarding');
 },[hydrated,state.mode,router]);
 if(!hydrated||state.mode!=='welcome')return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
  <ActivityIndicator color={colors.forest}/></View>;
 return <View style={{flex:1,backgroundColor:colors.canvas,paddingHorizontal:24,justifyContent:'center',alignItems:'center'}}>
  <View style={{width:'100%',maxWidth:460,backgroundColor:colors.paper,borderRadius:25,
   borderWidth:1,borderColor:colors.line,padding:width<400?26:42,gap:16}}>
   <Logo/>
   <Text style={{color:colors.ink,fontSize:35,letterSpacing:-1.3,fontWeight:'700',marginTop:24,lineHeight:42}}>
    A simpler way to know your nutrition.
   </Text>
   <Text style={{color:colors.muted,fontSize:15,lineHeight:23,marginBottom:26}}>
    Explore a complete fitmacros experience with a ready-to-use demo account. No sign-up or live services.
   </Text>
   <Button title="Continue as Demo User" onPress={()=>{enterDemo();router.replace('/today')}} testID="demo-enter"/>
   <Button title="Test Onboarding" kind="secondary" onPress={()=>{startOnboarding();router.push('/onboarding')}} testID="onboarding-enter"/>
   <Text style={{fontSize:12,lineHeight:18,color:colors.quiet,textAlign:'center',marginTop:10}}>
    Sample data only · Changes saved on this device
   </Text>
   {storageError&&<Text style={{fontSize:12,color:colors.danger}}>{storageError}</Text>}
  </View>
 </View>;
}
