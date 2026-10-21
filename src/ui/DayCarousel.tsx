import React,{useEffect,useRef,useState} from 'react';
import {Animated,Platform,Pressable,ScrollView,Text,View,useWindowDimensions,type NativeSyntheticEvent,type NativeScrollEvent} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable} from 'expo-glass-effect';
import {colors,spacing} from './tokens';
import {moveWeekKeepingWeekday,weekDates,weekdayIndex} from './weekCalendar';
import {useShellScrollProgress} from './Shell';

export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 const {width}=useWindowDimensions();
 const viewport=Math.min(690,Math.max(280,width>=1024?690:width-2*spacing.screen));
 const pager=useRef<ScrollView>(null);
 const progress=useShellScrollProgress();
 const [moving,setMoving]=useState(false);
 const index=weekdayIndex(selected);
 const [highlight]=useState(()=>new Animated.Value(index));
 const indexRef=useRef(index);
 const weekRef=useRef(weekDates(selected)[0]);
 const slot=viewport/7;
 const pill=Math.min(48,slot-3);
 const today=new Date(new Date().getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
 useEffect(()=>{
  if(indexRef.current!==index){
   indexRef.current=index;
   Animated.spring(highlight,{toValue:index,useNativeDriver:true,friction:9,tension:95}).start();
  }
 },[index,highlight]);
 // Recenter only when the displayed WEEK changes. A weekday tap must not reset scroll mid-gesture.
 useEffect(()=>{const week=weekDates(selected)[0];
  if(weekRef.current!==week){weekRef.current=week;pager.current?.scrollTo({x:viewport,animated:false});}
 },[selected,viewport]);
 useEffect(()=>{pager.current?.scrollTo({x:viewport,animated:false});},[viewport]);
 const navigate=(delta:number)=>{
  if(!delta||moving)return;
  setMoving(true);
  onSelect(moveWeekKeepingWeekday(selected,delta));
  // Wait for the new pages to render before re-centering.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{pager.current?.scrollTo({x:viewport,animated:false});setMoving(false);}));
 };
 const settle=(event:NativeSyntheticEvent<NativeScrollEvent>)=>{
  const dx=event.nativeEvent.contentOffset.x-viewport;
  if(Math.abs(dx)>=viewport*.27)navigate(dx>0?1:-1);
  else pager.current?.scrollTo({x:viewport,animated:true});
 };
 const pages=[moveWeekKeepingWeekday(selected,-1),selected,moveWeekKeepingWeekday(selected,1)];
 return <Animated.View testID="daily-date-carousel" pointerEvents={progress>=.55?'none':'auto'}
  style={{alignSelf:'center',width:viewport,height:72,marginBottom:spacing.sm,
   opacity:Math.max(0,1-progress*2.3)}}>
  <ScrollView ref={pager} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
   scrollEventThrottle={16} onLayout={()=>pager.current?.scrollTo({x:viewport,animated:false})}
   onMomentumScrollEnd={settle}
   onScrollEndDrag={e=>{if(Math.abs(e.nativeEvent.velocity?.x??0)<.06)settle(e);}}>
   {pages.map((anchor,page)=><View key={page} style={{width:viewport,height:70,flexDirection:'row',alignItems:'center'}}>
    <Animated.View pointerEvents="none" style={{position:'absolute',top:3,left:(slot-pill)/2,
     width:pill,height:61,borderRadius:20,overflow:'hidden',
     transform:[{translateX:highlight.interpolate({inputRange:[0,6],outputRange:[0,slot*6]})}]}}>
     {Platform.OS==='ios'&&isGlassEffectAPIAvailable()?
      <GlassView glassEffectStyle="regular" tintColor="#BEEFD0" style={{flex:1,borderRadius:20}}/>:
      <View style={{flex:1,backgroundColor:'rgba(56,177,104,.18)',
       borderColor:'rgba(42,151,83,.23)',borderWidth:1,borderRadius:20,
       ...(Platform.OS==='web'?{backdropFilter:'blur(13px)',WebkitBackdropFilter:'blur(13px)'}:{})}}/>}
    </Animated.View>
    {weekDates(anchor).map((day,i)=>{
     const date=new Date(day+'T12:00:00Z'),active=page===1&&i===index,isToday=day===today;
     return <Pressable key={day} accessibilityRole="button" accessibilityLabel={'View '+date.toDateString()}
      accessibilityState={{selected:active}} onPress={()=>onSelect(day)}
      style={{width:slot,height:66,alignItems:'center',justifyContent:'center',gap:3}}>
      <Text style={{fontSize:11.5,fontWeight:active?'600':'500',
       color:active?colors.forestDeep:isToday?colors.accent:colors.muted}}>
       {date.toLocaleDateString(undefined,{weekday:'short',timeZone:'UTC'})}
      </Text>
      <Text style={{fontSize:19,fontWeight:active||isToday?'700':'500',
       color:active?colors.forestDeep:isToday?colors.accent:colors.ink}}>{date.getUTCDate()}</Text>
     </Pressable>;
    })}
   </View>)}
  </ScrollView>
 </Animated.View>;
}
