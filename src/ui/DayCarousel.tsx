import React,{useLayoutEffect,useMemo,useRef,useState} from 'react';
import {Animated,Easing,PanResponder,Platform,Pressable,Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {colors,spacing} from './tokens';
import {weekDates,weekdayIndex} from './weekCalendar';
import {swipeWeekDecision} from './weekSwipe';

export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 const {width}=useWindowDimensions();
 const viewport=Math.min(690,Math.max(280,width>=1024?690:width-2*spacing.screen));
 const index=weekdayIndex(selected),slot=viewport/7,pill=Math.min(48,slot-3);
 const [offset]=useState(()=>new Animated.Value(-viewport));
 const [highlight]=useState(()=>new Animated.Value(index));
 const lastIndex=useRef(index);
 const moving=useRef(false);
 const today=new Date(new Date().getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
 useLayoutEffect(()=>{offset.setValue(-viewport);},[selected,viewport,offset]);
 React.useEffect(()=>{
  if(lastIndex.current===index)return;
  lastIndex.current=index;
  Animated.spring(highlight,{toValue:index,useNativeDriver:true,
   friction:9,tension:110}).start();
 },[index,highlight]);
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>false,
  onMoveShouldSetPanResponderCapture:(_,g)=>!moving.current&&Math.abs(g.dx)>12&&
   Math.abs(g.dx)>Math.abs(g.dy)*1.4,
  onPanResponderGrant:()=>{offset.stopAnimation();},
  onPanResponderMove:(_,g)=>offset.setValue(
   Math.max(-2*viewport,Math.min(0,-viewport+g.dx))),
  onPanResponderTerminationRequest:()=>false,
  onPanResponderRelease:(_,g)=>{
   const decision=swipeWeekDecision(selected,g.dx,g.vx,viewport);
   if(!decision.delta){
    Animated.spring(offset,{toValue:-viewport,useNativeDriver:true,
     friction:11,tension:115}).start();
    return;
   }
   moving.current=true;
   Animated.timing(offset,{toValue:-viewport*(decision.delta+1),
    duration:190,easing:Easing.out(Easing.cubic),useNativeDriver:true})
    .start(({finished})=>{
     moving.current=false;
     if(finished)onSelect(decision.selected);
     else offset.setValue(-viewport);
    });
  },
  onPanResponderTerminate:()=>{
   moving.current=false;
   Animated.spring(offset,{toValue:-viewport,useNativeDriver:true,
    friction:11,tension:115}).start();
  }
 }),[offset,onSelect,selected,viewport]);
 const pages=[-1,0,1].map(n=>({page:n,week:weekDates(
  // Use the selected date itself to retain weekday during week changes.
  new Date(Date.parse(selected+'T12:00:00Z')+n*7*86400000).toISOString().slice(0,10)
 )}));
 return <View testID="daily-date-carousel" {...responder.panHandlers}
  style={{alignSelf:'center',width:viewport,height:72,marginBottom:spacing.sm,
   overflow:'hidden',...(Platform.OS==='web'?({touchAction:'pan-y'} as unknown as ViewStyle):{})}}>
  <Animated.View style={{height:70,width:viewport*3,flexDirection:'row',
   transform:[{translateX:offset}]}}>
   {pages.map(({page,week})=><View key={page} testID="weekly-date-page"
    style={{width:viewport,height:70,flexDirection:'row',
     alignItems:'center',overflow:'hidden'}}>
    <Animated.View pointerEvents="none" style={{position:'absolute',top:3,
     left:(slot-pill)/2,width:pill,height:61,borderRadius:20,overflow:'hidden',
     transform:[{translateX:highlight.interpolate({inputRange:[0,6],
      outputRange:[0,slot*6],extrapolate:'clamp'})}]}}>
     <View testID="date-selection-fill" style={{flex:1,
      backgroundColor:colors.accent,borderRadius:20}}/>
    </Animated.View>
    {week.map((day,i)=>{
     const date=new Date(day+'T12:00:00Z'),highlighted=i===index;
     const active=page===0&&highlighted,isToday=day===today;
     return <Pressable key={day} accessibilityRole="button"
      accessibilityLabel={'View '+date.toDateString()}
      accessibilityState={{selected:active}} onPress={()=>{if(!moving.current)onSelect(day);}}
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
  </Animated.View>
 </View>;
}
