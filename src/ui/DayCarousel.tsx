import React,{useEffect,useRef,useState} from 'react';
import {Pressable,ScrollView,Text,View,useWindowDimensions,type NativeSyntheticEvent,type NativeScrollEvent} from 'react-native';
import {colors} from './tokens';
import {moveWeekKeepingWeekday,weekDates,weekdayIndex} from './weekCalendar';

export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 const {width}=useWindowDimensions();
 const viewport=Math.min(690,Math.max(280,width>=1024?690:width-34));
 const pager=useRef<ScrollView>(null);
 const [motion,setMotion]=useState(false);
 useEffect(()=>{pager.current?.scrollTo({x:viewport,animated:false});},[viewport,selected]);
 const pages=[moveWeekKeepingWeekday(selected,-1),selected,moveWeekKeepingWeekday(selected,1)];
 const navigate=(delta:number)=>{
  if(!delta||motion)return;
  setMotion(true);
  const next=moveWeekKeepingWeekday(selected,delta);
  onSelect(next);
  requestAnimationFrame(()=>{pager.current?.scrollTo({x:viewport,animated:false});setMotion(false);});
 };
 const settled=(e:NativeSyntheticEvent<NativeScrollEvent>)=>{
  const offset=e.nativeEvent.contentOffset.x;
  if(Math.abs(offset-viewport)>viewport*.30)navigate(offset>viewport?1:-1);
  else pager.current?.scrollTo({x:viewport,animated:true});
 };
 const index=weekdayIndex(selected);
 return <View testID="daily-date-carousel" style={{alignSelf:'center',width:viewport,height:68,marginBottom:8,overflow:'hidden'}}>
  <ScrollView ref={pager} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
   scrollEventThrottle={16} onLayout={()=>pager.current?.scrollTo({x:viewport,animated:false})}
   onMomentumScrollEnd={settled} onScrollEndDrag={e=>{
    if(Math.abs(e.nativeEvent.velocity?.x??0)<.05)settled(e);
   }}>
   {pages.map((anchor,page)=><View key={page} style={{width:viewport,height:68,flexDirection:'row',alignItems:'center'}}>
    {weekDates(anchor).map((day,i)=>{
     const date=new Date(day+'T12:00:00Z'),active=page===1&&i===index;
     return <Pressable key={day} accessibilityRole="button" accessibilityLabel={'View '+date.toDateString()}
      accessibilityState={{selected:active}} onPress={()=>{
       onSelect(day);
      }} style={{width:viewport/7,height:61,alignItems:'center',justifyContent:'center',gap:3}}>
      <View style={{height:59,width:Math.min(48,viewport/7-2),borderRadius:18,
       backgroundColor:active?colors.accent:'transparent',alignItems:'center',justifyContent:'center',gap:2}}>
       <Text style={{fontSize:11.5,fontWeight:'500',color:active?'#FFFFFF':colors.muted}}>
        {date.toLocaleDateString(undefined,{weekday:'short',timeZone:'UTC'})}
       </Text>
       <Text style={{fontSize:19,fontWeight:active?'600':'500',color:active?'#FFFFFF':colors.ink}}>{date.getUTCDate()}</Text>
      </View>
     </Pressable>;
    })}
   </View>)}
  </ScrollView>
 </View>;
}
