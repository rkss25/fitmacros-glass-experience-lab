import React,{useEffect,useRef,useState} from 'react';
import {Pressable,ScrollView,Text,View,useWindowDimensions,type NativeSyntheticEvent,type NativeScrollEvent} from 'react-native';
import {dateKey} from '../domain/logic';
import {shiftDate} from './metricMath';
import {colors} from './tokens';

const MIDDLE=24,COUNT=49;
export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 const {width}=useWindowDimensions();
 const itemWidth=Math.min(690,Math.max(280,width-34))/7;
 const [anchor,setAnchor]=useState(selected);
 const [ready,setReady]=useState(false);
 const track=useRef<ScrollView>(null);
 const [center,setCenter]=useState(MIDDLE);
 const at=(i:number)=>track.current?.scrollTo({x:i*itemWidth,y:0,animated:true});
 useEffect(()=>{if(!ready)return;track.current?.scrollTo({x:center*itemWidth,animated:false});},[ready,itemWidth,center]);
 const nearest=(e:NativeSyntheticEvent<NativeScrollEvent>)=>{
  const position=Math.max(0,Math.min(COUNT-1,Math.round(e.nativeEvent.contentOffset.x/itemWidth)));
  const day=shiftDate(anchor,position-MIDDLE);
  setCenter(position);
  if(day!==selected)onSelect(day);
  if(position<9||position>COUNT-9){setAnchor(day);setCenter(MIDDLE);
   requestAnimationFrame(()=>track.current?.scrollTo({x:MIDDLE*itemWidth,y:0,animated:false}));
  }
 };
 const dates=Array.from({length:COUNT},(_,i)=>shiftDate(anchor,i-MIDDLE));
 return <View testID="daily-date-carousel" style={{height:73,justifyContent:'center',marginBottom:11,overflow:'hidden'}}>
  <View pointerEvents="none" style={{position:'absolute',left:'42.857%',width:'14.286%',top:1,bottom:1,
   backgroundColor:colors.accent,borderRadius:20,zIndex:0}}/>
  <ScrollView ref={track} horizontal showsHorizontalScrollIndicator={false}
   contentContainerStyle={{alignItems:'center'}}
   scrollEventThrottle={16} decelerationRate="fast" snapToInterval={itemWidth} snapToAlignment="start"
   onLayout={()=>{if(!ready){setReady(true);requestAnimationFrame(()=>track.current?.scrollTo({x:MIDDLE*itemWidth,animated:false}));}}}
   onMomentumScrollEnd={nearest} onScrollEndDrag={event=>{if(Math.abs(event.nativeEvent.velocity?.x??0)<.1)nearest(event);}} style={{zIndex:1}}>
   {dates.map((day,i)=>{
    const date=new Date(day+'T12:00:00'),active=day===selected;
    return <Pressable key={day} accessibilityRole="button" accessibilityLabel={'View '+date.toDateString()}
     accessibilityState={{selected:active}} onPress={()=>{if(i!==center)at(i);}}
     style={{width:itemWidth,height:65,alignItems:'center',justifyContent:'center',gap:3}}>
     <Text style={{fontSize:11,fontWeight:'500',color:active?'#FFFFFF':colors.muted}}>{date.toLocaleDateString(undefined,{weekday:'short'})}</Text>
     <Text style={{fontSize:19,fontWeight:active?'600':'500',color:active?'#FFFFFF':colors.ink}}>{date.getDate()}</Text>
     <View style={{width:4,height:4,borderRadius:2,backgroundColor:day===dateKey()?(active?'#FFFFFF':colors.accent):'transparent'}}/>
    </Pressable>;
   })}
  </ScrollView>
 </View>;
}
