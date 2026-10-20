import React from 'react';
import {useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BarChart3,BookOpen,ChevronRight,NotebookPen,Plus,Settings2} from 'lucide-react-native';
import {Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {colors} from './tokens';
import {useDemo} from '../data/demo';

const nav=[
 {route:'/today' as const,label:'Food Log',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
];
export function Logo({small=false}:{small?:boolean}){
 return <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
  <View style={{width:28,height:28,borderRadius:9,backgroundColor:colors.forest,
    alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'800',fontSize:18}}>f</Text></View>
  {!small&&<Text style={{fontSize:19,fontWeight:'700',letterSpacing:-.7,color:colors.ink}}>fitmacros</Text>}
 </View>;
}
export function Shell({active,children,showAdd=true}:{active:string;children:React.ReactNode;showAdd?:boolean}){
 const {width}=useWindowDimensions(),insets=useSafeAreaInsets();
 const router=useRouter(),{state,storageError}=useDemo(),wide=width>=850;
 const activeNav=active==='/food-log'||active==='/manual'?'/today':active;
 return <View style={{flex:1,backgroundColor:'#F6F7F8',flexDirection:wide?'row':'column'}}>
  {wide&&<View style={{width:226,paddingTop:Math.max(32,insets.top+18),paddingHorizontal:18,paddingBottom:24,
   backgroundColor:'#FFFFFF',borderRightWidth:1,borderRightColor:'#E7E9EB'}}>
   <View style={{paddingHorizontal:12,marginBottom:48}}><Logo/></View>
   <View style={{gap:6}}>
    {nav.map(({route,label,Icon})=><Pressable key={route} onPress={()=>router.replace(route)}
     accessibilityRole="button" accessibilityLabel={label} accessibilityState={{selected:activeNav===route}}
     style={({pressed})=>({minHeight:49,paddingHorizontal:14,flexDirection:'row',gap:12,alignItems:'center',
      borderRadius:13,backgroundColor:activeNav===route?'#E7F0EB':pressed?'#F4F6F5':'transparent'})}>
      <Icon size={20} color={activeNav===route?colors.forestDeep:'#7B8389'} strokeWidth={1.9}/>
      <Text style={{fontSize:15,fontWeight:activeNav===route?'700':'500',
       color:activeNav===route?colors.forestDeep:'#536069'}}>{label}</Text>
    </Pressable>)}
   </View>
   <View style={{flex:1}}/>
   <Pressable onPress={()=>router.push('/settings')} accessibilityRole="button" accessibilityLabel="Settings"
    style={{flexDirection:'row',alignItems:'center',minHeight:48,paddingHorizontal:13,gap:12}}>
    <Settings2 size={19} color="#748088"/><Text style={{color:'#5D6870',fontSize:14}}>Settings</Text>
   </Pressable>
   <Text style={{paddingHorizontal:13,fontSize:11,color:'#A0A5AA'}} numberOfLines={1}>{state.profile.email}</Text>
  </View>}
  <View style={{flex:1,minWidth:0}}>
   <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
    contentContainerStyle={{paddingHorizontal:wide?32:17,paddingTop:wide?40:Math.max(18,insets.top+7),
      paddingBottom:wide?96:113,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:960}}>
    {storageError&&<View style={{padding:12,backgroundColor:'#FFF0E9',borderRadius:10,marginBottom:15}}>
      <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
    </View>}
    {children}
   </ScrollView>
   {active==='/today'&&showAdd&&<Pressable accessibilityRole="button" accessibilityLabel="Log food"
    testID="today-log-food" onPress={()=>router.push('/food-log')}
    style={({pressed})=>({position:'absolute',right:wide?35:20,
     bottom:wide?25:Math.max(insets.bottom,8)+72,width:56,height:56,borderRadius:28,
     backgroundColor:colors.forest,justifyContent:'center',alignItems:'center',
     transform:[{scale:pressed?.96:1}],elevation:5,shadowColor:'#253D32',shadowOpacity:.18,
     shadowOffset:{width:0,height:4},shadowRadius:10})}>
    <Plus size={28} color="#FFFFFF" strokeWidth={2.2}/>
   </Pressable>}
   {!wide&&<View style={{flexDirection:'row',backgroundColor:'#FFFFFF',borderTopColor:'#E7E9EB',
    borderTopWidth:1,paddingTop:6,paddingBottom:Math.max(insets.bottom,8)}}>
    {nav.map(({route,label,Icon})=><Pressable key={route} accessibilityRole="button"
     accessibilityLabel={label} accessibilityState={{selected:activeNav===route}}
     onPress={()=>router.replace(route)}
     style={{flex:1,minHeight:54,alignItems:'center',justifyContent:'center',gap:5}}>
     <Icon size={23} strokeWidth={activeNav===route?2.2:1.8}
      color={activeNav===route?colors.forest:'#98A0A5'}/>
     <Text style={{fontSize:11,color:activeNav===route?colors.forestDeep:'#8F979C',
      fontWeight:activeNav===route?'700':'500'}}>{label}</Text>
    </Pressable>)}
   </View>}
  </View>
 </View>;
}
export function TextLink({title,route}:{title:string;route:Href}){
 const router=useRouter();
 return <Pressable accessibilityRole="link" onPress={()=>router.push(route)}
  style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:4}}>
   <Text style={{color:colors.forest,fontWeight:'700',fontSize:14}}>{title}</Text>
   <ChevronRight color={colors.forest} size={17}/>
 </Pressable>;
}
