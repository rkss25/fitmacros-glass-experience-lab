import React,{useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Pressable,Text,View} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{cancelAnimation,useAnimatedReaction,useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {NotebookPen} from 'lucide-react-native';
import {SlidingSelectionFill} from './GlassSurface';
import {cardFill,colors} from './tokens';

export type NativeGlassTabItem={key:string;label:string;Icon?:typeof NotebookPen};
type Props={items:readonly NativeGlassTabItem[];selectedIndex:number;onSelect:(index:number)=>void;
 height:44|62;mode:'bottom'|'period';testID?:string};
const clamp=(v:number,min:number,max:number)=>{'worklet';return Math.max(min,Math.min(max,v));};
const SETTLE={damping:21,stiffness:190,mass:1,overshootClamping:false};

/** Layout and Lucide glyphs belong to fitmacros; the selected material is the
 * real iOS GlassView inside SlidingSelectionFill. Only TRANSLATION is animated.
 * No counterfeit shader, nonuniform resizing, synthetic lens or opaque overlay.
 * Apple UITabBar's private interpolation is not reproduced or claimed here.
 */
export function NativeGlassTabs({items,selectedIndex,onSelect,height,mode,testID}:Props){
 const [width,setWidth]=useState(0);
 const [moving,setMoving]=useState(false);
 const [pressing,setPressing]=useState(false);
 const [preview,setPreview]=useState<number|null>(null);
 const [reduceMotion,setReduceMotion]=useState(false);
 const held=useRef(false),committed=useRef(false);
 const count=items.length,step=count>0?width/count:0;
 const x=useSharedValue(0),cell=useSharedValue(0),dragOrigin=useSharedValue(0);
 const panActive=useSharedValue(false),didPan=useSharedValue(false);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)setReduceMotion(value);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduceMotion);
  return ()=>{active=false;sub.remove();};
 },[]);
 useEffect(()=>{
  if(step<=0)return;
  // Keep the actual router/period state authoritative after an external switch.
  if(!panActive.get()&&!moving)x.set(withTiming(selectedIndex*step,{duration:reduceMotion?0:180}));
 },[selectedIndex,step,reduceMotion,x,panActive,moving]);
 const finish=()=>{setMoving(false);setPressing(false);held.current=false;};
 const commit=(index:number)=>{
  if(index<0||index>=count)return;
  if(committed.current)return;
  committed.current=true;
  setPreview(index);
  onSelect(index);
  finish();
  setPreview(null);
 };
 const move=(index:number)=>{
  if(index<0||index>=count||step<=0)return;
  if(index===selectedIndex&&!moving){setPreview(null);return;}
  setMoving(true);
  const destination=index*step;
  cancelAnimation(x);
  if(reduceMotion){x.set(destination);commit(index);}
  else x.set(withSpring(destination,SETTLE,done=>{if(done)scheduleOnRN(commit,index);}));
 };
 const previewSlot=(index:number)=>setPreview(index);
 const panStart=()=>{setMoving(true);setPressing(true);};
 const panCancel=()=>{
  setPressing(false);setMoving(false);held.current=false;
  committed.current=false;setPreview(null);
 };
 const gesture=Gesture.Pan().activeOffsetX([-6,6]).failOffsetY([-18,18]).maxPointers(1)
  .onStart(()=>{
   if(cell.get()<=0)return;
   didPan.set(true);panActive.set(true);dragOrigin.set(x.get());
   scheduleOnRN(panStart);
  })
  .onUpdate(event=>{
   if(cell.get()<=0)return;
   x.set(clamp(dragOrigin.get()+event.translationX,0,(count-1)*cell.get()));
  })
  .onEnd(()=>{
   if(cell.get()<=0)return;
   const index=clamp(Math.round(x.get()/cell.get()),0,count-1);
   if(reduceMotion){
    x.set(index*cell.get());scheduleOnRN(commit,index);
   }else x.set(withSpring(index*cell.get(),SETTLE,done=>{
    if(done)scheduleOnRN(commit,index);
   }));
  })
  .onFinalize((_event,success)=>{
   const wasActive=panActive.get();
   panActive.set(false);
   if(!success&&wasActive){
    x.set(withTiming(selectedIndex*cell.get(),{duration:reduceMotion?0:130},done=>{
     if(done)scheduleOnRN(panCancel);
    }));
   }
  });
 useAnimatedReaction(
  ()=>cell.get()>0?clamp(Math.round(x.get()/cell.get()),0,count-1):selectedIndex,
  (slot,previous)=>{
   if(slot!==previous)scheduleOnRN(previewSlot,slot);
  },[count,selectedIndex]
 );
 const indicator=useAnimatedStyle(()=>({transform:[{translateX:x.get()}]}));
 const current=preview??selectedIndex;
 return <GestureDetector gesture={gesture}>
  <View testID={testID??'native-glass-tabs'}
   onLayout={event=>{
    const w=event.nativeEvent.layout.width;
    if(Math.abs(w-width)<.5)return;
    const next=count>0?w/count:0;
    cancelAnimation(x);x.set(selectedIndex*next);cell.set(next);setWidth(w);
   }}
   style={{width:'100%',height,borderRadius:height/2,backgroundColor:mode==='period'?cardFill:'transparent',
    borderCurve:'continuous',justifyContent:'center',overflow:'visible'}}>
   {step>0&&<Animated.View pointerEvents="none" testID="native-glass-selection" style={[
    {position:'absolute',left:mode==='bottom'?3:4,top:2,
     width:Math.max(0,step-(mode==='bottom'?6:8)),height:height-4,
     borderRadius:(height-4)/2,borderCurve:'continuous'},indicator]}>
    <SlidingSelectionFill moving={moving||pressing} nativeMaterial="clear"
     radius={(height-4)/2} transitionDuration={0.22}
     style={{flex:1,borderRadius:(height-4)/2}}/>
   </Animated.View>}
   <View style={{flex:1,flexDirection:'row',paddingHorizontal:0}}>
    {items.map((item,index)=>{
     const Icon=item.Icon,active=current===index;
     return <Pressable key={item.key} testID={'native-glass-'+item.key.replace(/[^a-z0-9]/gi,'-')}
      accessibilityRole="tab" accessibilityLabel={mode==='bottom'&&item.key==='/today'?'Food Log':item.label}
      accessibilityState={{selected:active}}
      accessibilityHint={mode==='bottom'?'Select or swipe between destinations':'Select or swipe between periods'}
      onPressIn={()=>{committed.current=false;held.current=false;didPan.set(false);setPressing(true);}}
      onLongPress={()=>{held.current=true;setMoving(true);}}
      delayLongPress={330}
      onPressOut={()=>{
       setPressing(false);
       if(held.current&&!didPan.get()){move(index);}
      }}
      onTouchCancel={()=>{if(panActive.get()||didPan.get())return;
       panCancel();cancelAnimation(x);x.set(selectedIndex*step);}}
      onPress={()=>{if(held.current||didPan.get()||committed.current)return;move(index);}}
      style={{flex:1,minWidth:0,minHeight:44,alignItems:'center',justifyContent:'center',
       gap:mode==='bottom'?1:0}}>
      {mode==='bottom'&&Icon&&<Icon size={24} strokeWidth={2.55} color={active?colors.accent:colors.ink}/>}
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.85} style={{
       fontSize:mode==='bottom'?11.4:13,fontWeight:active?'600':'500',
       color:mode==='bottom'&&active?colors.accent:colors.ink}}>{item.label}</Text>
     </Pressable>;
    })}
   </View>
  </View>
 </GestureDetector>;
}
