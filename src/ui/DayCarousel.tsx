import React,{useEffect,useRef,useState} from 'react';
import {Animated,Pressable,ScrollView,Text,View,useWindowDimensions,type NativeSyntheticEvent,type NativeScrollEvent} from 'react-native';
import {colors,spacing} from './tokens';
import {moveWeekKeepingWeekday,weekDates,weekdayIndex} from './weekCalendar';

export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 const {width}=useWindowDimensions();
 const viewport=Math.min(690,Math.max(280,width>=1024?690:width-2*spacing.screen));
 const pager=useRef<ScrollView>(null);
 const moving=useRef(false);
 const skipMomentum=useRef(false);
 const selectedRef=useRef(selected);
 useEffect(()=>{selectedRef.current=selected;},[selected]);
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
   Animated.spring(highlight,{toValue:index,useNativeDriver:true,friction:9,tension:110}).start();
  }
 },[index,highlight]);
 // The selected date is the sole source for pager, highlight, logs and goals.
 // Commit on drag-end: momentum-end is not guaranteed on iOS mobile web.
 useEffect(()=>{
  const week=weekDates(selected)[0];
  if(weekRef.current!==week){
   weekRef.current=week;
   pager.current?.scrollTo({x:viewport,animated:false});
   moving.current=false;
  }
 },[selected,viewport]);
 useEffect(()=>{pager.current?.scrollTo({x:viewport,animated:false});},[viewport]);
 const navigate=(delta:number)=>{
  if(!delta||moving.current)return;
  moving.current=true;
  onSelect(moveWeekKeepingWeekday(selectedRef.current,delta));
 };
 const settle=(event:NativeSyntheticEvent<NativeScrollEvent>,momentum=false)=>{
  if(momentum&&skipMomentum.current){skipMomentum.current=false;return;}
  if(moving.current)return;
  const dx=event.nativeEvent.contentOffset.x-viewport;
  if(Math.abs(dx)>=viewport*.14){
   if(!momentum)skipMomentum.current=true;
   navigate(dx>0?1:-1);
  }else if(!momentum)pager.current?.scrollTo({x:viewport,animated:true});
 };
 const pages=[moveWeekKeepingWeekday(selected,-1),selected,moveWeekKeepingWeekday(selected,1)];
 return <View testID="daily-date-carousel" style={{alignSelf:'center',width:viewport,
  height:72,marginBottom:spacing.sm}}>
  <ScrollView ref={pager} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
   scrollEventThrottle={16} onLayout={()=>pager.current?.scrollTo({x:viewport,animated:false})}
   onScrollBeginDrag={()=>{skipMomentum.current=false;}}
   onMomentumScrollEnd={e=>settle(e,true)}
   onScrollEndDrag={e=>settle(e,false)}>
   {pages.map((anchor,page)=><View key={page} testID="weekly-date-page" style={{width:viewport,height:70,flexDirection:'row',alignItems:'center',overflow:'hidden'}}>
    <Animated.View pointerEvents="none" style={{position:'absolute',top:3,left:(slot-pill)/2,
     width:pill,height:61,borderRadius:20,overflow:'hidden',
     transform:[{translateX:highlight.interpolate({inputRange:[0,6],outputRange:[0,slot*6],extrapolate:'clamp'})}]}}>
     <View testID="date-selection-fill" style={{flex:1,backgroundColor:colors.accent,
      borderRadius:20}}/>
    </Animated.View>
    {weekDates(anchor).map((day,i)=>{
     const date=new Date(day+'T12:00:00Z'),highlighted=i===index,active=page===1&&highlighted,isToday=day===today;
     return <Pressable key={day} accessibilityRole="button" accessibilityLabel={'View '+date.toDateString()}
      accessibilityState={{selected:active}} onPress={()=>onSelect(day)}
      style={{width:slot,height:66,alignItems:'center',justifyContent:'center',gap:3}}>
      <Text style={{fontSize:11.5,fontWeight:highlighted?'600':'500',
       color:highlighted?'#FFFFFF':isToday?colors.accent:colors.muted}}>
       {date.toLocaleDateString(undefined,{weekday:'short',timeZone:'UTC'})}
      </Text>
      <Text style={{fontSize:19,fontWeight:highlighted||isToday?'700':'500',
       color:highlighted?'#FFFFFF':isToday?colors.accent:colors.ink}}>{date.getUTCDate()}</Text>
     </Pressable>;
    })}
   </View>)}
  </ScrollView>
 </View>;
}
