import React,{useEffect,useState} from 'react';
import {AccessibilityInfo,Pressable,Text,View} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {NotebookPen} from 'lucide-react-native';
import {SlidingSelectionFill} from './GlassSurface';
import {colors,cardFill} from './tokens';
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
 useAppearance();
 const [reduceMotion,setReduceMotion]=useState(false);
 const [width,setWidth]=useState(0),[moving,setMoving]=useState(false);
 const [dragging,setDragging]=useState(false);
 const [pressing,setPressing]=useState(false);
 const [previewIndex,setPreviewIndex]=useState<number|null>(null);
 const count=items.length,step=width/count;
 const x=useSharedValue(0),cell=useSharedValue(0),lastCommitted=useSharedValue(selectedIndex);
 const previewSlot=useSharedValue(selectedIndex);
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
  lastCommitted.set(selectedIndex);
  previewSlot.set(selectedIndex);
  x.set(withTiming(selectedIndex*step,{duration:reduceMotion?0:200}));
 },[selectedIndex,step,width,dragging,moving,reduceMotion,lastCommitted,previewSlot,x]);
 const beginDrag=()=>{
  setDragging(true);
  setMoving(!reduceMotion);
 };
 const showPreview=(index:number)=>setPreviewIndex(index);
 const endMotion=()=>{setDragging(false);setMoving(false);setPressing(false);setPreviewIndex(null);};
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
  if(!reduceMotion)setMoving(true);
  x.set(withTiming(index*step,{duration:reduceMotion?0:215},done=>{
   if(done)scheduleOnRN(endMotion);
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
  })
  .onUpdate(event=>{
   if(cell.get()<=0)return;
   x.set(clamp(event.x-cell.get()/2,0,(count-1)*cell.get()));
   // One lens stretches most while passing between destinations.
   if(mode==='bottom'&&!reduceMotion){
    const between=Math.abs(x.get()/cell.get()-Math.round(x.get()/cell.get()));
    lensScaleX.set(1.58+between*.34);
   }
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
    scheduleOnRN(endMotion);
   }else{
    if(mode==='bottom')lensScaleX.set(withSpring(1.58,{
     damping:24,stiffness:255,overshootClamping:true
    }));
    x.set(withSpring(index*cell.get(),{
     damping:25,stiffness:260,mass:.92,overshootClamping:true
    },done=>{if(done){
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
     scheduleOnRN(endMotion);
    }}));
  });
 const engaged=moving||dragging||pressing;
 // Movement belongs to the existing scrub's UI-thread selection position.
 // Animate the bottom lens frame, not a nonuniformly stretched oval.
 // Metric period selectors preserve their original transform and motion.
 useEffect(()=>{
  const expand=engaged&&!reduceMotion;
  lensScaleX.set(withSpring(expand?(mode==='bottom'?1.58:1.12):1,{
   damping:24,stiffness:255,overshootClamping:true
  }));
  lensScaleY.set(withSpring(expand?(mode==='bottom'?1.88:1.22):1,{
   damping:24,stiffness:255,overshootClamping:true
  }));
 },[engaged,mode,reduceMotion,lensScaleX,lensScaleY]);
 const indicator=useAnimatedStyle(()=>{
  // Vary physical width/height so the glass keeps circular end caps during
  // transitions. The icons beneath retain their own original dimensions.
  if(mode==='bottom'){
   const restWidth=Math.max(0,cell.get()-6);
   const actualWidth=restWidth*lensScaleX.get();
   const actualHeight=42*lensScaleY.get();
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
 const pillHeight=mode==='bottom'?42:height-4;
 const selection=step>0?<Animated.View testID="native-scrub-indicator" pointerEvents="none"
  accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={[{position:'absolute',top:mode==='bottom'?(height-pillHeight)/2:2,left:mode==='bottom'?3:4,
   width:Math.max(0,step-(mode==='bottom'?6:8)),height:pillHeight,
   borderRadius:mode==='bottom'?999:pillHeight/2,borderCurve:'continuous',overflow:'visible'},indicator]}>
  <SlidingSelectionFill moving={moving||dragging||pressing} nativeMaterial={material}
   radius={mode==='bottom'?999:pillHeight/2} style={{flex:1,borderRadius:mode==='bottom'?999:pillHeight/2}}/>
 </Animated.View>:null;
 return <GestureDetector gesture={pan}>
  <View testID={testID??'native-scrub-tabs'} onLayout={event=>measure(event.nativeEvent.layout.width)}
   style={{width:'100%',height,borderRadius:height/2,justifyContent:'center',
    backgroundColor:contrastBackdrop?'transparent':mode==='period'?cardFill:'transparent',
    borderCurve:'continuous',
    overflow:'visible'}}>
   {mode==='period'&&selection}
   <View style={{flexDirection:'row',height:'100%'}}>
    {items.map((item,index)=>{
     const Icon=item.Icon,active=index===(previewIndex??selectedIndex);
     return <Pressable key={item.key} testID={'native-scrub-'+item.key.replace(/[^a-z0-9]/gi,'-')}
      accessibilityRole="tab" accessibilityLabel={mode==='bottom'&&item.key==='/today'?'Food Log':item.label}
      accessibilityHint={mode==='bottom'?'Drag across tabs or double-tap to open':'Drag or double-tap to select a period'}
      accessibilityState={{selected:active}}
      onPressIn={()=>{if(!panActive.get())didPan.set(false);setPressing(true);}}
      onPressOut={()=>setPressing(false)}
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
   {/* Refractive bottom lens overlays the glyphs, without intercepting tabs. */}
   {mode==='bottom'&&selection}
  </View>
 </GestureDetector>;
}
