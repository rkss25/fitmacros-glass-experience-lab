import React,{useEffect,useState} from 'react';
import {AccessibilityInfo,Pressable,Text,View} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {NotebookPen} from 'lucide-react-native';
import {SlidingSelectionFill,FlatSelectionFill} from './GlassSurface';
import {colors} from './tokens';
import {useAppearance} from './appearance';

export type ScrubItem={key:string;label:string;Icon?:typeof NotebookPen};
type Props={items:readonly ScrubItem[];selectedIndex:number;onSelect:(index:number)=>void;
 height:number;mode:'bottom'|'period';testID?:string;material?:'regular'|'clear';contrastBackdrop?:boolean};

const clamp=(n:number,lo:number,hi:number)=>{'worklet';return Math.max(lo,Math.min(hi,n));};

/** One iOS-only native gesture owner for bottom destinations and metric period tabs.
 * Selection is committed once, on release; no route/data writes during finger tracking.
 * Other platforms load NativeScrubTabs.tsx and never import a native gesture module.
 */
export function NativeScrubTabs({items,selectedIndex,onSelect,height,mode,testID,material='regular',contrastBackdrop=false}:Props){
 const {isDark}=useAppearance();
 const [reduceMotion,setReduceMotion]=useState(false);
 const [width,setWidth]=useState(0),[moving,setMoving]=useState(false);
 const [dragging,setDragging]=useState(false);
 const [previewIndex,setPreviewIndex]=useState<number|null>(null);
 const count=items.length,step=width/count;
 const x=useSharedValue(0),cell=useSharedValue(0),lastCommitted=useSharedValue(selectedIndex);
 const glassOpacity=useSharedValue(0);
 const previewSlot=useSharedValue(selectedIndex);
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
  cell.set(next);lastCommitted.set(selectedIndex);previewSlot.set(selectedIndex);x.set(selectedIndex*next);glassOpacity.set(0);
  setWidth(value);
 };
 useEffect(()=>{
  if(width<=0||dragging||moving)return;
  const previous=lastCommitted.get();
  lastCommitted.set(selectedIndex);
  previewSlot.set(selectedIndex);
  if(!reduceMotion&&previous!==selectedIndex)
   glassOpacity.set(withTiming(1,{duration:55}));
  x.set(withTiming(selectedIndex*step,{duration:reduceMotion?0:200},done=>{
   if(done)glassOpacity.set(withTiming(0,{duration:reduceMotion?0:70}));
  }));
 },[selectedIndex,step,width,dragging,moving,reduceMotion,lastCommitted,previewSlot,x,glassOpacity]);
 const beginDrag=()=>{
  setDragging(true);
  setMoving(!reduceMotion);
 };
 const showPreview=(index:number)=>setPreviewIndex(index);
 const endMotion=()=>{setDragging(false);setMoving(false);setPreviewIndex(null);};
 const choose=(index:number)=>{
  if(index<0||index>=count)return;
  onSelect(index);
 };
 const press=(index:number)=>{
  // Never dispatch a trailing Pressable activation for a UI-thread drag.
  // A new touch rearms this bit in onPressIn, including during spring settle.
  if(didPan.get()||panActive.get())return;
  if(index===selectedIndex)return;
  lastCommitted.set(index);
  setPreviewIndex(index);
  if(!reduceMotion){
   setMoving(true);
   glassOpacity.set(withTiming(1,{duration:55}));
  }
  x.set(withTiming(index*step,{duration:reduceMotion?0:215},done=>{
   if(done){
    glassOpacity.set(withTiming(0,{duration:reduceMotion?0:70}));
    scheduleOnRN(endMotion);
   }
  }));
  choose(index);
 };
 const pan=Gesture.Pan().activeOffsetX([-6,6]).failOffsetY([-20,20]).maxPointers(1)
  .onStart(event=>{
   if(cell.get()<=0)return;
   panActive.set(true);
   didPan.set(true);
   scheduleOnRN(beginDrag);
   x.set(clamp(event.x-cell.get()/2,0,(count-1)*cell.get()));
   glassOpacity.set(reduceMotion?0:1);
  })
  .onUpdate(event=>{
   if(cell.get()<=0)return;
   x.set(clamp(event.x-cell.get()/2,0,(count-1)*cell.get()));
   const slot=clamp(Math.round(x.get()/cell.get()),0,count-1);
   if(slot!==previewSlot.get()){
    previewSlot.set(slot);
    scheduleOnRN(showPreview,slot);
   }
  })
  .onEnd(()=>{
   if(cell.get()<=0)return;
   const index=clamp(Math.round(x.get()/cell.get()),0,count-1);
   lastCommitted.set(index);
   previewSlot.set(index);
   scheduleOnRN(showPreview,index);
   if(reduceMotion){
    // Direct finger tracking is still permitted; avoid animated settle on release.
    x.set(index*cell.get());
    glassOpacity.set(0);
    scheduleOnRN(endMotion);
   }else{
    x.set(withSpring(index*cell.get(),{
     damping:25,stiffness:260,mass:.92,overshootClamping:true
    },done=>{if(done){
     glassOpacity.set(withTiming(0,{duration:70}));
     scheduleOnRN(endMotion);
    }}));
   }
   scheduleOnRN(choose,index);
  })
  .onFinalize((_event,success)=>{
   const activated=panActive.get();
   panActive.set(false);
   // Every ordinary tap also finalizes a failed Pan. It must NOT overwrite
   // the Pressable selection animation with a rollback to the former cell.
   if(success||!activated)return;
   scheduleOnRN(showPreview,lastCommitted.get());
   x.set(withTiming(lastCommitted.get()*cell.get(),{duration:reduceMotion?0:130},
    done=>{if(done){
     glassOpacity.set(withTiming(0,{duration:reduceMotion?0:70}));
     scheduleOnRN(endMotion);
    }}));
  });
 const indicator=useAnimatedStyle(()=>({transform:[{translateX:x.get()}]}));
 const glassLayer=useAnimatedStyle(()=>({opacity:glassOpacity.get()}));
 return <GestureDetector gesture={pan}>
  <View testID={testID??'native-scrub-tabs'} onLayout={event=>measure(event.nativeEvent.layout.width)}
   style={{width:'100%',height,borderRadius:height/2,justifyContent:'center',
    backgroundColor:contrastBackdrop?'transparent':mode==='period'?(isDark?'#333338':'#E6E8EB'):'transparent',
    overflow:'visible'}}>
   {step>0&&<Animated.View testID="native-scrub-indicator" pointerEvents="none"
    style={[{position:'absolute',top:2,left:mode==='bottom'?3:4,
     width:Math.max(0,step-(mode==='bottom'?6:8)),height:height-4,
     borderRadius:(height-4)/2,overflow:'hidden'},indicator]}>
    <FlatSelectionFill radius={(height-4)/2}
     style={{flex:1,borderRadius:(height-4)/2}}/>
    <Animated.View pointerEvents="none" testID="native-scrub-glass-layer"
     style={[{position:'absolute',top:0,bottom:0,left:0,right:0,
      borderRadius:(height-4)/2,overflow:'hidden'},glassLayer]}>
     <SlidingSelectionFill moving nativeMaterial={material}
      radius={(height-4)/2} style={{flex:1,borderRadius:(height-4)/2}}/>
    </Animated.View>
   </Animated.View>}
   <View style={{flexDirection:'row',height:'100%'}}>
    {items.map((item,index)=>{
     const Icon=item.Icon,active=index===(previewIndex??selectedIndex);
     return <Pressable key={item.key} testID={'native-scrub-'+item.key.replace(/[^a-z0-9]/gi,'-')}
      accessibilityRole="tab" accessibilityLabel={mode==='bottom'&&item.key==='/today'?'Food Log':item.label}
      accessibilityHint={mode==='bottom'?'Drag across tabs or double-tap to open':'Drag or double-tap to select a period'}
      accessibilityState={{selected:active}}
      onPressIn={()=>{if(!panActive.get())didPan.set(false);}}
      onPress={()=>press(index)}
      style={{flex:1,minWidth:0,alignItems:'center',justifyContent:'center',gap:mode==='bottom'?1:0}}>
      {mode==='bottom'&&Icon&&<Icon size={24} strokeWidth={2.55}
       color={active?colors.accent:colors.ink}/>}
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.85}
       style={{fontSize:mode==='bottom'?11.4:13,
       fontWeight:active?'600':'500',color:active?colors.accent:colors.ink}}>
       {item.label}
      </Text>
     </Pressable>;
    })}
   </View>
  </View>
 </GestureDetector>;
}
