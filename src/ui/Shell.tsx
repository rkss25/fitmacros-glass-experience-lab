import React from 'react';
import {useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BarChart3,BookOpen,CalendarDays,ChevronRight,NotebookPen,Settings2} from 'lucide-react-native';
import {Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {colors} from './tokens';
import {useDemo} from '../data/demo';
const nav=[
 {route:'/today' as const,label:'Today',Icon:CalendarDays},
 {route:'/food-log' as const,label:'Food Log',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
 {route:'/settings' as const,label:'More',Icon:Settings2},
];
export function Logo({small=false}:{small?:boolean}){
 return <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
  <View style={{width:28,height:28,borderRadius:9,backgroundColor:colors.forest,
    alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'800',fontSize:18}}>f</Text></View>
  {!small&&<Text style={{fontSize:18,fontWeight:'700',letterSpacing:-.6,color:colors.ink}}>fitmacros</Text>}
 </View>;
}
export function Shell({active,children}:{active:string;children:React.ReactNode}){
 const {width}=useWindowDimensions();const router=useRouter();const {state,storageError}=useDemo();
 const insets=useSafeAreaInsets();const wide=width>=850;
 return <View style={{flex:1,backgroundColor:colors.canvas,flexDirection:wide?'row':'column'}}>
  {wide&&<View style={{width:230,backgroundColor:colors.paper,borderRightWidth:1,borderRightColor:colors.line,
   paddingTop:Math.max(32,insets.top+18),paddingHorizontal:18,paddingBottom:24}}>
    <View style={{paddingHorizontal:13,marginBottom:54}}><Logo/></View>
    <View style={{gap:5}}>
     {nav.map(({route,label,Icon})=><Pressable key={route} accessibilityRole="button"
      accessibilityState={{selected:active===route}} onPress={()=>router.push(route)}
      style={({pressed})=>({minHeight:49,borderRadius:12,flexDirection:'row',gap:13,alignItems:'center',
       paddingHorizontal:14,backgroundColor:active===route?colors.forestLight:pressed?'#F2F5F1':'transparent'})}>
      <Icon size={19} strokeWidth={1.8} color={active===route?colors.forestDeep:colors.muted}/>
      <Text style={{fontSize:14,color:active===route?colors.forestDeep:colors.muted,fontWeight:active===route?'700':'500'}}>{label}</Text>
     </Pressable>)}
    </View>
    <View style={{flex:1}}/>
    <View style={{padding:13,borderTopWidth:1,borderTopColor:colors.line,gap:5}}>
     <Text style={{color:colors.ink,fontWeight:'600',fontSize:13}}>Demo workspace</Text>
     <Text style={{color:colors.muted,fontSize:12}}>{state.profile.email}</Text>
    </View>
   </View>}
  <View style={{flex:1,minWidth:0}}>
   {!wide&&<View style={{paddingTop:Math.max(insets.top+12,21),paddingHorizontal:22,paddingBottom:13,
    backgroundColor:colors.paper,borderBottomWidth:1,borderBottomColor:colors.line}}>
     <Logo/>
   </View>}
   <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
    contentContainerStyle={{paddingHorizontal:wide?38:20,paddingTop:wide?56:29,
      paddingBottom:45,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:970}}>
    {storageError&&<View style={{padding:12,backgroundColor:'#FFF0E9',borderRadius:10,marginBottom:14}}>
      <Text style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
     </View>}
    {children}
   </ScrollView>
   {!wide&&<View style={{flexDirection:'row',borderTopWidth:1,borderColor:colors.line,backgroundColor:colors.paper,
     paddingBottom:Math.max(insets.bottom,9),paddingTop:9}}>
    {nav.map(({route,label,Icon})=><Pressable key={route} accessibilityRole="button"
     accessibilityLabel={label} accessibilityState={{selected:active===route}}
     onPress={()=>router.push(route)} style={{flex:1,minHeight:52,gap:5,alignItems:'center',justifyContent:'center'}}>
     <Icon size={21} strokeWidth={1.8} color={active===route?colors.forestDeep:colors.quiet}/>
     <Text numberOfLines={1} style={{fontSize:10.5,color:active===route?colors.forestDeep:colors.muted,
      fontWeight:active===route?'700':'500'}}>{label}</Text>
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
