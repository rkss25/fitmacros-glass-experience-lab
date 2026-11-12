import React,{useLayoutEffect,useMemo,useRef,useState} from 'react';
import {Animated,Easing,PanResponder,Platform,Pressable,Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {colors,spacing} from './tokens';
import {GlassSurface} from './GlassSurface';
import {pressFeedback,motion} from './interactionMotion';
import {useReducedMotion} from './motionPreference';
import {weekDates,weekdayIndex} from './weekCalendar';
import {swipeWeekDecision} from './weekSwipe';

export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 const {width}=useWindowDimensions();
 const reduced=useReducedMotion();
 const viewport=Math.min(690,Math.max(280,width>=1024?690:width-2*spacing.screen));
 // Flight freezes only the painted strip during the slide; selected remains the single diary authority.
 const [flight,setFlight]=useState<string|null>(null);
 const index=weekdayIndex(flight??selected),slot=viewport/7,pill=Math.min(48,slot-3);
 const [offset]=useState(()=>new Animated.Value(-viewport));
 const [highlight]=useState(()=>new Animated.Value(index));
 const lastIndex=useRef(index);
 const [moving,setMoving]=useState(false);
 const today=new Date(new Date().getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
 useLayoutEffect(()=>{if(!flight)offset.setValue(-viewport);},[selected,viewport,offset,flight]);
 React.useEffect(()=>{
  if(lastIndex.current===index)return;
  lastIndex.current=index;
  if(reduced){highlight.stopAnimation();highlight.setValue(index);return;}
  Animated.spring(highlight,{toValue:index,useNativeDriver:true,
   friction:9,tension:110}).start();
 },[index,highlight,reduced]);
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>false,
  onMoveShouldSetPanResponderCapture:(_,g)=>Math.abs(g.dx)>12&&
   Math.abs(g.dx)>Math.abs(g.dy)*1.4,
  onPanResponderGrant:()=>{offset.stopAnimation();
   if(moving){offset.setValue(-viewport);setFlight(null);setMoving(false);}
  },
  onPanResponderMove:(_,g)=>offset.setValue(
   Math.max(-2*viewport,Math.min(0,-viewport+g.dx))),
  onPanResponderTerminationRequest:()=>false,
  onPanResponderRelease:(_,g)=>{
   const decision=swipeWeekDecision(selected,g.dx,g.vx,viewport);
   if(!decision.delta){
    if(reduced){offset.setValue(-viewport);return;}
    Animated.spring(offset,{toValue:-viewport,useNativeDriver:true,
     friction:11,tension:115}).start();
    return;
   }
   if(reduced){
    offset.setValue(-viewport);setFlight(null);setMoving(false);
    onSelect(decision.selected);
    return;
   }
   // Commit on gesture release, never after an animation callback. All nutrient data
   // and the compact date are derived from this one selected ISO date immediately.
   setMoving(true);
   setFlight(selected);
   onSelect(decision.selected);
   Animated.timing(offset,{toValue:-viewport*(decision.delta+1),
    duration:motion.selection,easing:Easing.out(Easing.cubic),useNativeDriver:true})
    .start(({finished})=>{
     if(finished){setMoving(false);setFlight(null);}
    });
  },
  onPanResponderTerminate:()=>{
   setMoving(false);
   if(reduced)offset.setValue(-viewport);
   else Animated.spring(offset,{toValue:-viewport,useNativeDriver:true,
    friction:11,tension:115}).start();
  }
 }),[offset,onSelect,selected,viewport,moving,reduced]);
 const pages=[-1,0,1].map(n=>({page:n,week:weekDates(
  // Use the selected date itself to retain weekday during week changes.
  new Date(Date.parse((flight??selected)+'T12:00:00Z')+n*7*86400000).toISOString().slice(0,10)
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
     left:(slot-pill)/2,width:pill,height:61,borderRadius:20,
     overflow:'visible',
     transform:[{translateX:highlight.interpolate({inputRange:[0,6],
      outputRange:[0,slot*6],extrapolate:'clamp'})}]}}>
     <GlassSurface testID="date-selection-fill" variant="solidAccent" radius={20}
      interactive style={{flex:1,borderRadius:20,}}/>
    </Animated.View>
    {week.map((day,i)=>{
     const date=new Date(day+'T12:00:00Z'),highlighted=i===index;
     const active=day===selected,isToday=day===today;
     return <Pressable key={day} accessibilityRole="button"
      accessibilityLabel={'View '+date.toDateString()}
      accessibilityState={{selected:active}} aria-current={active?'date':undefined}
      onPress={()=>{if(!moving)onSelect(day);}}
      style={({pressed})=>[{width:slot,height:66,alignItems:'center',justifyContent:'center',gap:3},pressFeedback(pressed,'selection')]}>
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
