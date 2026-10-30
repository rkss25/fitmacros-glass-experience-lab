import React,{useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Pressable,Text,View} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedReaction,useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {NotebookPen} from 'lucide-react-native';
import {SlidingSelectionFill} from './GlassSurface';
import {colors,cardFill} from './tokens';
import {useAppearance} from './appearance';

export type ScrubItem={key:string;label:string;Icon?:typeof NotebookPen};
type Props={items:readonly ScrubItem[];selectedIndex:number;onSelect:(index:number)=>void;
 height:number;mode:'bottom'|'period';testID?:string;material?:'regular'|'clear';contrastBackdrop?:boolean};

const clamp=(n:number,lo:number,hi:number)=>{'worklet';return Math.max(lo,Math.min(hi,n));};

// Mildly underdamped springs: a smooth water-like settle without an abrupt snap.
// Shared only by the iOS bottom selector; metric-period navigation is unchanged.
const WATER_SPRING={damping:18,stiffness:150,mass:1,overshootClamping:false};
const WATER_SLIDE={damping:19,stiffness:155,mass:1,overshootClamping:false};

/** One iOS-only native gesture owner for bottom destinations and metric period tabs.
 * Selection is committed once, on release; no route/data writes during finger tracking.
 * Other platforms load NativeScrubTabs.tsx and never import a native gesture module.
 */
export function NativeScrubTabs({items,selectedIndex,onSelect,height,mode,testID,material='regular',contrastBackdrop=false}:Props){
 useAppearance();
 const [reduceMotion,setReduceMotion]=useState(false);
 const [width,setWidth]=useState(0),[moving,setMoving]=useState(false);
 const [dragging,setDragging]=useState(false);
 const [pressing,setPressing]=useState(false);
 const [holding,setHolding]=useState(false);
 const heldWithoutDrag=useRef(false);
 const awaitingRoute=useRef<number|null>(null);
 const [previewIndex,setPreviewIndex]=useState<number|null>(null);
 const count=items.length,step=width/count;
 const x=useSharedValue(0),cell=useSharedValue(0),lastCommitted=useSharedValue(selectedIndex);
 const previewSlot=useSharedValue(selectedIndex),dragStartX=useSharedValue(0);
 const lensScaleX=useSharedValue(1),lensScaleY=useSharedValue(1);
 // Gesture-owned suppression: unlike scheduled React state, this is set synchronously
 // by the UI-thread Pan and cleared only by a genuinely new Pressable touch.
 const panActive=useSharedValue(false),didPan=useSharedValue(false);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)setReduceMotion(value);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduceMotion);
  return ()=>{active=false;sub.remove();};
 },[]);
 const measure=(value:number)=>{
  if(width===value)return;
  const next=value/count;
  cell.set(next);lastCommitted.set(selectedIndex);previewSlot.set(selectedIndex);x.set(selectedIndex*next);
  setWidth(value);
 };
 useEffect(()=>{
  if(width<=0||dragging||moving)return;
  // Router state can lag a completed optical transition. Never spring
  // backwards to the old route while the newly selected screen mounts.
  if(mode==='bottom'&&awaitingRoute.current!==null&&awaitingRoute.current!==selectedIndex)return;
  if(awaitingRoute.current===selectedIndex)awaitingRoute.current=null;
  lastCommitted.set(selectedIndex);
  previewSlot.set(selectedIndex);
  if(mode==='bottom'&&!reduceMotion){
   x.set(withSpring(selectedIndex*step,WATER_SLIDE));
  }else{
   x.set(withTiming(selectedIndex*step,{duration:reduceMotion?0:200}));
  }
 },[selectedIndex,step,width,dragging,moving,reduceMotion,lastCommitted,previewSlot,x,mode]);
 const beginDrag=()=>{
  setDragging(true);
  setMoving(!reduceMotion);
 };
 const finishDrag=()=>{setDragging(false);setHolding(false);};
 const showPreview=(index:number)=>setPreviewIndex(index);
 // A route update is deliberately delayed until the iOS lens has arrived.
 // Keep the visual selection through that update so no old-accent flash occurs.
 const endMotion=()=>{
  setDragging(false);setMoving(false);setPressing(false);setHolding(false);
  if(mode==='period')setPreviewIndex(null);
 };
 useEffect(()=>{
  if(mode==='bottom'&&!moving&&!dragging&&previewIndex!==null&&previewIndex===selectedIndex)
   setPreviewIndex(null);
 },[mode,moving,dragging,previewIndex,selectedIndex]);
 const choose=(index:number)=>{
  if(index<0||index>=count)return;
  onSelect(index);
 };
 const finishBottomSelection=(index:number)=>{
  // Cancelled springs do not call this; a later touch owns the destination.
  if(index<0||index>=count)return;
  lastCommitted.set(index);
  awaitingRoute.current=index;
  setPreviewIndex(index);
  endMotion();
  choose(index);
 };
 const press=(index:number,fromHeldRelease=false)=>{
  // Never dispatch a trailing Pressable activation for a UI-thread drag.
  // A new touch rearms this bit in onPressIn, including during spring settle.
  if(didPan.get()||panActive.get())return;
  if(mode==='bottom'&&heldWithoutDrag.current&&!fromHeldRelease)return;
  if(index===selectedIndex&&!moving&&!dragging){setPreviewIndex(null);return;}
  if(mode==='period')setPreviewIndex(index);
  if(!reduceMotion)setMoving(true);
  if(mode==='period'){
   x.set(withTiming(index*step,{duration:reduceMotion?0:215},done=>{
    if(done)scheduleOnRN(endMotion);
   }));
  }else if(reduceMotion){
   x.set(index*step);
   finishBottomSelection(index);
  }else{
   x.set(withSpring(index*step,WATER_SLIDE,done=>{
    if(done)scheduleOnRN(finishBottomSelection,index);
   }));
  }
  if(mode==='period')choose(index);
 };
 const pan=Gesture.Pan().activeOffsetX([-6,6]).failOffsetY([-20,20]).maxPointers(1)
  .onStart(event=>{
   if(cell.get()<=0)return;
   panActive.set(true);
   didPan.set(true);
   if(mode==='bottom')dragStartX.set(x.get());
   else x.set(clamp(event.x-cell.get()/2,0,(count-1)*cell.get()));
   scheduleOnRN(beginDrag);
  })
  .onUpdate(event=>{
   if(cell.get()<=0)return;
   // Main navigation tracks translation from its lens, avoiding an initial
   // teleport. Period selectors retain their original absolute-finger behavior.
   x.set(clamp(mode==='bottom'?dragStartX.get()+event.translationX:
    event.x-cell.get()/2,0,(count-1)*cell.get()));
   const slot=clamp(Math.round(x.get()/cell.get()),0,count-1);
   if(slot!==previewSlot.get()){
    previewSlot.set(slot);
    scheduleOnRN(showPreview,slot);
   }
  })
  .onEnd(()=>{
   if(cell.get()<=0)return;
   const index=clamp(Math.round(x.get()/cell.get()),0,count-1);
   previewSlot.set(index);
   scheduleOnRN(showPreview,index);
   scheduleOnRN(finishDrag);
   if(reduceMotion){
    // Finger tracking remains available; no inertial animation in Reduce Motion.
    x.set(index*cell.get());
    if(mode==='bottom')scheduleOnRN(finishBottomSelection,index);
    else scheduleOnRN(endMotion);
   }else{
    x.set(withSpring(index*cell.get(),mode==='bottom'?WATER_SLIDE:{
     damping:25,stiffness:260,mass:.92,overshootClamping:true
    },done=>{if(done){
     if(mode==='bottom')scheduleOnRN(finishBottomSelection,index);
     else scheduleOnRN(endMotion);
    }}));
   }
   if(mode==='period')scheduleOnRN(choose,index);
  })
  .onFinalize((_event,success)=>{
   const activated=panActive.get();
   panActive.set(false);
   // Every ordinary tap also finalizes a failed Pan. It must NOT overwrite
   // the Pressable selection animation with a rollback to the former cell.
   if(success||!activated)return;
   scheduleOnRN(finishDrag);
   scheduleOnRN(showPreview,lastCommitted.get());
   if(mode==='bottom'&&!reduceMotion){
    x.set(withSpring(lastCommitted.get()*cell.get(),WATER_SLIDE,
     done=>{if(done)scheduleOnRN(endMotion);}));
   }else{
    x.set(withTiming(lastCommitted.get()*cell.get(),{duration:reduceMotion?0:130},
     done=>{if(done)scheduleOnRN(endMotion);}));
   }
  });
 const engaged=moving||dragging||pressing||holding;
 // A tap widens the full-height pill without increasing height. Only hold/scrub
 // creates the taller native lens. Both return with the same soft spring.
 // The selected text follows the lens's nearest cell, not the route change.
 const tall=mode==='bottom'&&(holding||dragging)&&!reduceMotion;
 useEffect(()=>{
  const expand=engaged&&!reduceMotion;
  lensScaleX.set(withSpring(expand?(mode==='bottom'?1.16:1.12):1,
   mode==='bottom'?WATER_SPRING:{damping:24,stiffness:260,overshootClamping:true}));
  lensScaleY.set(withSpring(mode==='bottom'?(tall?(height+10)/(height-4):1):(expand?1.22:1),
   mode==='bottom'?WATER_SPRING:{damping:24,stiffness:260,overshootClamping:true}));
 },[engaged,tall,mode,height,reduceMotion,lensScaleX,lensScaleY]);
 useAnimatedReaction(
  ()=>cell.get()>0?clamp(Math.round(x.get()/cell.get()),0,count-1):selectedIndex,
  (slot)=>{
   if(mode==='bottom'&&slot!==previewSlot.get()){
    previewSlot.set(slot);
    scheduleOnRN(showPreview,slot);
   }
  },[mode,count,selectedIndex]
 );
 const indicator=useAnimatedStyle(()=>{
  // Vary physical width/height so the glass keeps circular end caps during
  // transitions. The icons beneath retain their own original dimensions.
  if(mode==='bottom'){
   const restWidth=Math.max(0,cell.get()-6);
   const actualWidth=restWidth*lensScaleX.get();
   const actualHeight=(height-4)*lensScaleY.get();
   return {
    left:3-(actualWidth-restWidth)/2,
    top:(height-actualHeight)/2,
    width:actualWidth,height:actualHeight,
    borderRadius:actualHeight/2,
    transform:[{translateX:x.get()}]
   };
  }
  return {transform:[
   {translateX:x.get()},{scaleX:lensScaleX.get()},{scaleY:lensScaleY.get()}
  ]};
 });
 const pillHeight=height-4;
 const selection=step>0?<Animated.View testID="native-scrub-indicator" pointerEvents="none"
  accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={[{position:'absolute',top:mode==='bottom'?(height-pillHeight)/2:2,left:mode==='bottom'?3:4,
   width:Math.max(0,step-(mode==='bottom'?6:8)),height:pillHeight,
   borderRadius:mode==='bottom'?999:pillHeight/2,borderCurve:'continuous',overflow:'visible'},indicator]}>
  <SlidingSelectionFill moving={engaged} nativeMaterial={material}
   transitionDuration={mode==='bottom'?0.28:0.12} radius={mode==='bottom'?999:pillHeight/2} style={{flex:1,borderRadius:mode==='bottom'?999:pillHeight/2}}/>
 </Animated.View>:null;
 return <GestureDetector gesture={pan}>
  <View testID={testID??'native-scrub-tabs'} onLayout={event=>measure(event.nativeEvent.layout.width)}
   style={{width:'100%',height,borderRadius:height/2,justifyContent:'center',
    backgroundColor:contrastBackdrop?'transparent':mode==='period'?cardFill:'transparent',
    borderCurve:'continuous',
    overflow:'visible'}}>
   {/* Place native optical material BELOW icon/label artwork: the native
       refraction shapes the capsule background, not the readable glyphs. */}
   {selection}
   <View style={{flexDirection:'row',height:'100%'}}>
    {items.map((item,index)=>{
     const Icon=item.Icon,active=index===(previewIndex??selectedIndex);
     return <Pressable key={item.key} testID={'native-scrub-'+item.key.replace(/[^a-z0-9]/gi,'-')}
      accessibilityRole="tab" accessibilityLabel={mode==='bottom'&&item.key==='/today'?'Food Log':item.label}
      accessibilityHint={mode==='bottom'?'Drag across tabs or double-tap to open':'Drag or double-tap to select a period'}
      accessibilityState={{selected:active}}
      onPressIn={()=>{
       if(!panActive.get()){didPan.set(false);heldWithoutDrag.current=false;}
       setPressing(true);
      }}
      onLongPress={mode==='bottom'?()=>{
       if(!panActive.get()){
        heldWithoutDrag.current=true;
        setHolding(true);
        if(index!==selectedIndex&&!reduceMotion){
         x.set(withSpring(index*step,WATER_SLIDE));
        }
       }
      }:undefined}
      delayLongPress={mode==='bottom'?320:undefined}
      onPressOut={()=>{
       setPressing(false);
       setHolding(false);
       // RN may suppress onPress after onLongPress. Commit exactly once on
       // release if this hold never became a Pan; Pan owns scrub selection.
       if(mode==='bottom'&&heldWithoutDrag.current&&!didPan.get()&&!panActive.get()){
        press(index,true);
       }
      }}
      onPress={()=>press(index)}
      style={{flex:1,minWidth:0,minHeight:44,alignItems:'center',justifyContent:'center',gap:mode==='bottom'?1:0}}>
      {mode==='bottom'&&Icon&&<Icon size={24} strokeWidth={2.55}
       color={active?colors.accent:colors.ink}/>}
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.85}
       style={{fontSize:mode==='bottom'?11.4:13,
       fontWeight:active?'600':'500',color:mode==='bottom'&&active?colors.accent:colors.ink}}>
       {item.label}
      </Text>
     </Pressable>;
    })}
   </View>
  </View>
 </GestureDetector>;
}
