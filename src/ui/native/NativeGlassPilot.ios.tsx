import React,{useCallback,useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {useRouter} from 'expo-router';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Gesture,GestureDetector,GestureHandlerRootView} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {Bell,BookOpen,ChevronLeft,FileSliders,Info,NotebookPen,Share2,BarChart3} from 'lucide-react-native';
import {colors,flatCardSurface,spacing} from '../tokens';
import {FlatSelectionFill,useReduceTransparency} from '../GlassSurface';
import {useAppearance} from '../appearance';

type PilotStyle='regular'|'clear';
type Item={label:string;Icon?:typeof NotebookPen};
const navigation:Item[]=[
 {label:'Logs',Icon:NotebookPen},{label:'Insights',Icon:BarChart3},
 {label:'Library',Icon:BookOpen},{label:'Simulator',Icon:FileSliders}
];
const periods:Item[]=[{label:'Weekly'},{label:'Monthly'},{label:'Yearly'}];

const nativeGlass=isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
const clamp=(n:number,min:number,max:number)=>{
 'worklet';
 return Math.min(max,Math.max(min,n));
};

/** Isolated pilot ONLY: no routing or data changes. The same gesture owner serves both selector sizes. */
function ScrubSelector({items,selected,onSelect,height=60,material,showIcons=false,reducedMotion=false,contrast=false}:{
 items:readonly Item[];selected:number;onSelect:(index:number)=>void;height?:number;
 material:PilotStyle;showIcons?:boolean;reducedMotion?:boolean;contrast?:boolean;
}){
 const {isDark}=useAppearance(),reducedTransparency=useReduceTransparency();
 const [trackWidth,setTrackWidth]=useState(0),[inMotion,setInMotion]=useState(false);
 const width=trackWidth/items.length;
 const x=useSharedValue(0),cell=useSharedValue(0),count=items.length;
 const selectedValue=useSharedValue(selected);
 const motionEnabled=nativeGlass&&!reducedTransparency&&!reducedMotion;
 // Synchronize position only from actual layout measurement and explicit interactions.
 // Do not mutate UI-thread shared values in an ordinary React effect: React compiler
 // treats those references as immutable effect dependencies.
 const measure=(measured:number)=>{
  if(measured===trackWidth)return;
  const slot=measured/count;
  cell.value=slot;
  selectedValue.value=selected;
  x.value=selected*slot;
  setTrackWidth(measured);
 };
 const finish=useCallback((index:number)=>onSelect(index),[onSelect]);
 const tap=useCallback((index:number)=>{
  if(width<=0)return;
  setInMotion(motionEnabled);
  const destination=index*width;
  selectedValue.value=index;
  if(reducedMotion){
   x.value=destination;
   setInMotion(false);
  }else{
   x.value=withTiming(destination,{duration:motionEnabled?155:180},completed=>{
    if(completed)scheduleOnRN(setInMotion,false);
   });
  }
  finish(index);
 },[finish,width,x,selectedValue,motionEnabled,reducedMotion]);
 const pan=Gesture.Pan().activeOffsetX([-7,7]).failOffsetY([-22,22]).maxPointers(1)
  .onStart(event=>{
   if(cell.value<=0)return;
   if(!reducedMotion)scheduleOnRN(setInMotion,true);
   x.value=clamp(event.x-cell.value/2,0,(count-1)*cell.value);
  })
  .onUpdate(event=>{
   if(cell.value<=0)return;
   x.value=clamp(event.x-cell.value/2,0,(count-1)*cell.value);
  })
  .onEnd(()=>{
   if(cell.value<=0)return;
   const index=clamp(Math.round(x.value/cell.value),0,count-1);
   selectedValue.value=index;
   const target=index*cell.value;
   if(reducedMotion){
    x.value=target;
    scheduleOnRN(setInMotion,false);
   }else{
    x.value=withSpring(target,{damping:23,stiffness:285,mass:0.9,overshootClamping:true},
     done=>{if(done)scheduleOnRN(setInMotion,false);});
   }
   scheduleOnRN(finish,index);
  })
  .onFinalize((_event,success)=>{
   if(success)return;
   x.value=selectedValue.value*cell.value;
   scheduleOnRN(setInMotion,false);
  });
 const movingStyle=useAnimatedStyle(()=>({transform:[{translateX:x.value}]}));
 return <GestureDetector gesture={pan}>
  <View testID={showIcons?'pilot-bottom-track':'pilot-period-track'}
   onLayout={event=>measure(event.nativeEvent.layout.width)}
   style={{width:'100%',height,borderRadius:height/2,backgroundColor:contrast?'transparent':isDark?'#2A2A2E':'#F7F8F9',
    justifyContent:'center',overflow:'hidden'}}>
   {width>0&&<Animated.View testID="pilot-animated-selection" pointerEvents="none"
    style={[{position:'absolute',left:3,top:3,width:Math.max(0,width-6),height:height-6,
     borderRadius:(height-6)/2,overflow:'hidden'},movingStyle]}>
    {inMotion&&nativeGlass&&!reducedTransparency&&!reducedMotion?
     <GlassView glassEffectStyle={material} colorScheme={isDark?'dark':'light'}
      isInteractive={false} style={{flex:1,borderRadius:(height-6)/2}}/>:
     <FlatSelectionFill radius={(height-6)/2} style={{flex:1}}/>}
   </Animated.View>}
   <View style={{height:'100%',flexDirection:'row'}}>
    {items.map((item,index)=>{
     const Icon=item.Icon;
     const chosen=selected===index;
     return <Pressable key={item.label} testID={'pilot-selector-'+item.label.toLowerCase()}
      accessibilityRole="tab" accessibilityLabel={item.label}
      accessibilityState={{selected:chosen}} onPress={()=>tap(index)}
      style={{flex:1,justifyContent:'center',alignItems:'center',gap:1}}>
      {showIcons&&Icon&&<Icon size={22} strokeWidth={2.4} color={chosen?colors.accent:colors.ink}/>}
      <Text style={{fontSize:showIcons?11:14,fontWeight:chosen?'600':'500',
       color:chosen?colors.accent:colors.ink}}>{item.label}</Text>
     </Pressable>;
    })}
   </View>
  </View>
 </GestureDetector>;
}

/** Long-hold shows a label and never dispatches the associated tap on release. */
function HoldPreview({title,Icon,onAction,reducedMotion}:{
 title:string;Icon:typeof Bell;onAction:(name:string)=>void;reducedMotion:boolean;
}){
 const {isDark}=useAppearance(),reducedTransparency=useReduceTransparency();
 const [held,setHeld]=useState(false);
 const ignoreTap=useRef(false);
 const expansion=useSharedValue(0);
 const expandedWidth=Math.min(175,80+title.length*7);
 const expand=(next:boolean)=>{
  setHeld(next);
  expansion.value=reducedMotion?(next?1:0):
   withTiming(next?1:0,{duration:next?180:140});
 };
 const style=useAnimatedStyle(()=>({width:50+(expandedWidth-50)*expansion.value}));
 return <Pressable accessibilityRole="button" accessibilityLabel={title}
  accessibilityHint={'Hold to preview '+title+', release to dismiss without activating'}
  onPressIn={()=>{ignoreTap.current=false;}}
  onLongPress={()=>{ignoreTap.current=true;expand(true);}}
  delayLongPress={380}
  onPressOut={()=>expand(false)}
  onPress={()=>{if(!ignoreTap.current)onAction(title);}}
  style={{height:52,width:expandedWidth,alignItems:'flex-start',justifyContent:'center'}}>
  <Animated.View style={[{height:50,borderRadius:25,overflow:'hidden'},style]}>
   {nativeGlass&&!reducedTransparency?
    <GlassView glassEffectStyle="regular" colorScheme={isDark?'dark':'light'} isInteractive
     style={{flex:1,borderRadius:25,flexDirection:'row',alignItems:'center',paddingHorizontal:13,gap:9}}>
     <Icon size={21} color={colors.ink}/>
     {held&&<Text numberOfLines={1} style={{fontSize:13,fontWeight:'600',color:colors.ink}}>{title}</Text>}
    </GlassView>:
    <View style={{flex:1,borderRadius:25,flexDirection:'row',alignItems:'center',paddingHorizontal:13,
     gap:9,backgroundColor:isDark?'#414247':'#ECEEF0'}}>
     <Icon size={21} color={colors.ink}/>
     {held&&<Text numberOfLines={1} style={{fontSize:13,fontWeight:'600',color:colors.ink}}>{title}</Text>}
    </View>}
  </Animated.View>
 </Pressable>;
}
export default function NativeGlassPilot(){
 const router=useRouter(),{isDark}=useAppearance();
 const {width}=useWindowDimensions();
 const [bottom,setBottom]=useState(0),[period,setPeriod]=useState(0);
 const [material,setMaterial]=useState<PilotStyle>('regular');
 const [contrast,setContrast]=useState(false),[lastAction,setLastAction]=useState('No action activated');
 const [reducedMotion,setReducedMotion]=useState(false);
 useEffect(()=>{
  let live=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(live)setReducedMotion(v);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReducedMotion);
  return ()=>{live=false;sub.remove();};
 },[]);
 const isCompact=width<350;
 return <GestureHandlerRootView style={{flex:1,backgroundColor:colors.canvas}}>
  <SafeAreaView edges={['top','bottom']} style={{flex:1}}>
   <ScrollView contentContainerStyle={{padding:spacing.screen,paddingBottom:35,gap:22}}
    showsVerticalScrollIndicator={false}>
    <View style={{flexDirection:'row',alignItems:'center',gap:14}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Close interaction pilot"
      onPress={()=>router.back()} style={{minHeight:44,minWidth:44,justifyContent:'center'}}>
      <ChevronLeft size={25} color={colors.ink}/>
     </Pressable>
     <View style={{flex:1}}>
      <Text accessibilityRole="header" style={{fontSize:22,fontWeight:'700',color:colors.ink}}>
       Native Glass Pilot
      </Text>
      <Text style={{fontSize:12,color:colors.muted}}>Isolated iOS interaction study — no navigation changes</Text>
     </View>
    </View>
    <View style={[flatCardSurface,{padding:15,gap:12}]}>
     <Text style={{fontWeight:'700',color:colors.ink,fontSize:16}}>Material comparison</Text>
     <Text style={{fontSize:13,lineHeight:19,color:colors.muted}}>
      Keep the app in Light theme first. Compare native Regular and Clear against porcelain and contrasting backgrounds.
     </Text>
     <View style={{flexDirection:'row',gap:8}}>
      {(['regular','clear'] as const).map(name=><Pressable key={name}
       accessibilityRole="button" accessibilityState={{selected:material===name}}
       onPress={()=>setMaterial(name)}
       style={{minHeight:44,flex:1,alignItems:'center',justifyContent:'center',
        borderRadius:18,backgroundColor:material===name?(isDark?'#565760':'#E1E4E8'):(isDark?'#303035':'#F3F4F5')}}>
       <Text style={{color:colors.ink,fontWeight:material===name?'700':'500'}}>
        {name==='regular'?'Regular':'Clear'}
       </Text>
      </Pressable>)}
     </View>
     <Pressable accessibilityRole="button" accessibilityState={{selected:contrast}}
      onPress={()=>setContrast(v=>!v)} style={{minHeight:44,justifyContent:'center'}}>
      <Text style={{color:colors.ink}}>Backdrop: {contrast?'contrasting samples':'porcelain'}</Text>
     </Pressable>
     <Text style={{fontSize:12,color:colors.muted}}>
      Native glass: {nativeGlass?'available':'unavailable (flat fallback)'} · Reduce Motion: {reducedMotion?'on':'off'}
     </Text>
    </View>
    <View style={[flatCardSurface,{padding:15,gap:12}]}>
     <Text style={{fontWeight:'700',color:colors.ink,fontSize:16}}>Bottom navigation prototype</Text>
     <Text style={{fontSize:13,lineHeight:19,color:colors.muted}}>
      Tap a destination or drag horizontally across the bar. No screens are opened. Selection commits once on release.
     </Text>
     <View style={{padding:contrast?12:0,borderRadius:28,
      backgroundColor:contrast?(isDark?'#334F57':'#B8D6DD'):'transparent'}}>
      <ScrubSelector items={navigation} selected={bottom} onSelect={setBottom} height={65}
       material={material} showIcons reducedMotion={reducedMotion} contrast={contrast}/>
     </View>
     <Text style={{fontSize:12,color:colors.muted}}>Preview selection: {navigation[bottom]?.label}</Text>
    </View>
    <View style={[flatCardSurface,{padding:15,gap:12}]}>
     <Text style={{fontWeight:'700',color:colors.ink,fontSize:16}}>Period tabs — same gesture owner</Text>
     <Text style={{fontSize:13,lineHeight:19,color:colors.muted}}>
      Weekly / Monthly / Yearly has the same drag-to-select interaction, scaled to a compact tab control.
     </Text>
     <View style={{padding:contrast?10:0,borderRadius:22,
      backgroundColor:contrast?(isDark?'#503E50':'#ECD9E9'):'transparent'}}>
      <ScrubSelector items={periods} selected={period} onSelect={setPeriod} height={48}
       material={material} reducedMotion={reducedMotion} contrast={contrast}/>
     </View>
     <Text style={{fontSize:12,color:colors.muted}}>Preview period: {periods[period]?.label}</Text>
    </View>
    <View style={[flatCardSurface,{padding:15,gap:12}]}>
     <Text style={{fontWeight:'700',color:colors.ink,fontSize:16}}>Glass action long-hold</Text>
     <Text style={{fontSize:13,lineHeight:19,color:colors.muted}}>
      Tap performs a sample action immediately. Hold expands the glass label; releasing after a hold must never activate it.
     </Text>
     <View style={{flexDirection:isCompact?'column':'row',gap:4}}>
      <HoldPreview title="Notifications" Icon={Bell} onAction={setLastAction} reducedMotion={reducedMotion}/>
      <HoldPreview title="Share" Icon={Share2} onAction={setLastAction} reducedMotion={reducedMotion}/>
      <HoldPreview title="Information" Icon={Info} onAction={setLastAction} reducedMotion={reducedMotion}/>
     </View>
     <Text accessibilityLiveRegion="polite" style={{fontSize:12,color:colors.muted}}>
      Last tapped action: {lastAction}
     </Text>
    </View>
    <Text style={{fontSize:12,lineHeight:18,color:colors.muted}}>
     Pilot only. Production tab routes, GlassControl, matte cards, calendar, widget interactions,
     web, Android and PWA are not modified. Compare in Light/Dark and with Reduce Transparency enabled;
     final animations and material choices require actual iPhone acceptance.
    </Text>
   </ScrollView>
  </SafeAreaView>
 </GestureHandlerRootView>;
}
