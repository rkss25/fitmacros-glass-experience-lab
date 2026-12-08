import React,{createContext,useContext,useEffect,useLayoutEffect,useRef,useState,useSyncExternalStore} from 'react';
import {AccessibilityInfo,Animated,AppState,Easing,Platform,Text,View,useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Check,X} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import {GlassSurface} from './GlassSurface';
import {useReducedMotion} from './motionPreference';
import {useAppearance} from './appearance';
import {colors,spacing} from './tokens';
import {transitions} from './interactionMotion';
import {toastColors,toastDimensions,toastLifetime,toastMessage,toastMotionFrame,syncToastPresentation,completeToastPresentation,type ToastKind} from './toastPolicy';

type Toast={id:number;kind:ToastKind;message:string;phase:'visible'|'exiting';phaseStartedAt:number};
type Host={id:symbol;depth:number;order:number};
type Snapshot={toast:Toast|null;host:symbol|null};
const hosts=new Map<symbol,Host>();
const listeners=new Set<()=>void>();
let snapshot:Snapshot={toast:null,host:null};
let sequence=0,hostOrder=0,screenReader=false;
let timer:ReturnType<typeof setTimeout>|null=null;
const Layer=createContext(0);
const subscribe=(fn:()=>void)=>{listeners.add(fn);return ()=>{listeners.delete(fn);};};
const getSnapshot=()=>snapshot;
function publish(toast=snapshot.toast){
 let foremost:Host|undefined;
 for(const host of hosts.values()){
  if(!foremost||host.depth>foremost.depth||(host.depth===foremost.depth&&host.order>foremost.order))foremost=host;
 }
 const owner=foremost?.id??null;
 if(snapshot.toast===toast&&snapshot.host===owner)return;
 snapshot={toast,host:owner};listeners.forEach(fn=>fn());
}
function clearTimer(){if(timer!==null){clearTimeout(timer);timer=null;}}
function clearToast(){clearTimer();publish(null);}
const hapticKind={
 success:Haptics.NotificationFeedbackType.Success,
 failure:Haptics.NotificationFeedbackType.Error,
 warning:Haptics.NotificationFeedbackType.Warning
} as const;

/** Global public API: one visible toast, latest event wins, no per-screen timer.
 * Call only after durable success or for a genuinely transient status.
 * Detailed validation and retry actions remain in their existing owners.
 */
export function showToast(kind:ToastKind,message:string):void{
 const text=toastMessage(message);if(!text)return;
 clearTimer();
 const id=++sequence;
 publish({id,kind,message:text,phase:'visible',phaseStartedAt:Date.now()});
 if(Platform.OS==='ios')void Haptics.notificationAsync(hapticKind[kind]).catch(()=>{});
 if(screenReader)AccessibilityInfo.announceForAccessibility(text);
 timer=setTimeout(()=>{
  if(snapshot.toast?.id!==id)return;
  publish({...snapshot.toast,phase:'exiting',phaseStartedAt:Date.now()});
  timer=setTimeout(()=>{if(snapshot.toast?.id===id)clearToast();},transitions.toast.exitMs);
 },toastLifetime(kind,screenReader));
}

/** Logical layer only: native sheets keep their genuine presentation and
 * register a host within their own window instead of opening another Modal. */
export function ToastLayer({children}:{children:React.ReactNode}){
 const depth=useContext(Layer);
 return <Layer.Provider value={depth+1}>{children}</Layer.Provider>;
}
/** A native presentation stays the toast owner until its actual dismissal
 * (or host unmount). Do not transfer to the underlying window on X alone. */
export function useToastPresentationHost(visible:boolean,retainThroughDismissal:boolean){
 const [presentation,setPresentation]=useState({visible,session:0,active:visible});
 if(presentation.visible!==visible)setPresentation(syncToastPresentation(presentation,visible));
 const complete=()=>setPresentation(current=>completeToastPresentation(current,presentation.session));
 return {enabled:retainThroughDismissal?presentation.active:visible,complete};
}
export function ToastHost({enabled=true,top}:{enabled?:boolean;top:number}){
 const depth=useContext(Layer);
 const id=useRef(Symbol('toast-host')).current;
 useLayoutEffect(()=>{
  if(!enabled)return;
  hosts.set(id,{id,depth,order:++hostOrder});publish();
  return ()=>{hosts.delete(id);publish();};
 },[enabled,depth,id]);
 const current=useSyncExternalStore(subscribe,getSnapshot,getSnapshot);
 if(!enabled||current.host!==id||!current.toast)return null;
 return <ToastCapsule key={current.toast.id} toast={current.toast} top={top}/>;
}
function ToastCapsule({toast,top}:{toast:Toast;top:number}){
 useAppearance();
 const {width,fontScale}=useWindowDimensions();
 const reduced=useReducedMotion();
 const height=Math.max(toastDimensions.height,Math.ceil(toastDimensions.fontSize*Math.max(1,fontScale)*1.3)+2*spacing.sm);
 const capsuleWidth=Math.min(Math.max(0,width-2*spacing.screen),Math.max(toastDimensions.width,Math.ceil(toastDimensions.width*Math.min(Math.max(1,fontScale),1.3))));
 const travel=top+height+spacing.sm;
 const duration=toast.phase==='exiting'?transitions.toast.exitMs:transitions.toast.enterMs;
 const [offset]=React.useState(()=>new Animated.Value(travel*toastMotionFrame(
  toast.phase,Date.now()-toast.phaseStartedAt,duration,reduced).offsetFraction));
 useEffect(()=>{
  const frame=toastMotionFrame(toast.phase,Date.now()-toast.phaseStartedAt,duration,reduced);
  const destination=toast.phase==='exiting'?-travel:0;
  offset.setValue(frame.offsetFraction*travel);
  if(!frame.remainingMs)return;
  // Continue the original cubic from its current time, rather than replaying
  // the whole curve when a different presentation host mounts this toast.
  const curve=toast.phase==='exiting'?Easing.in(Easing.cubic):Easing.out(Easing.cubic);
  const elapsed=1-frame.remainingMs/duration,start=curve(elapsed);
  const animation=Animated.timing(offset,{toValue:destination,duration:frame.remainingMs,
   easing:t=>start>=1?1:(curve(elapsed+(1-elapsed)*t)-start)/(1-start),useNativeDriver:true});
  animation.start();
  return ()=>animation.stop();
 },[toast.phase,toast.phaseStartedAt,duration,reduced,travel,offset]);
 const palette=toastColors[toast.kind];
 return <View pointerEvents="none" accessible={false}
  accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  style={{position:'absolute',top,left:0,right:0,alignItems:'center',zIndex:100}}>
  <Animated.View style={{width:capsuleWidth,height,transform:[{translateY:offset}]}}>
   <GlassSurface variant="popup" radius={height/2} testID={'status-toast-'+toast.kind}
    style={{flex:1,flexDirection:'row',alignItems:'center',paddingHorizontal:spacing.md,gap:spacing.sm}}>
    <View style={{width:toastDimensions.iconSize,height:toastDimensions.iconSize,
     borderRadius:toastDimensions.iconSize/2,backgroundColor:palette.fill,alignItems:'center',justifyContent:'center'}}>
     {toast.kind==='success'?<Check size={20} strokeWidth={2.8} color={palette.ink}/>:
      toast.kind==='failure'?<X size={20} strokeWidth={2.8} color={palette.ink}/>:
      <Text allowFontScaling={false} style={{fontSize:23,fontWeight:'700',lineHeight:27,color:palette.ink}}>!</Text>}
    </View>
    <Text numberOfLines={1} ellipsizeMode="tail" style={{flex:1,fontSize:toastDimensions.fontSize,fontWeight:'500',color:colors.ink}}>
     {toast.message}
    </Text>
   </GlassSurface>
  </Animated.View>
 </View>;
}
/** Exactly one root lifecycle, plus presentation-local render hosts.
 * No overlay window, blocking backdrop, duplicated message or navigation effect. */
export function ToastMaster(){
 const insets=useSafeAreaInsets();
 useEffect(()=>{
  let mounted=true;
  void AccessibilityInfo.isScreenReaderEnabled().then(value=>{if(mounted)screenReader=value;}).catch(()=>{});
  const accessibility=AccessibilityInfo.addEventListener('screenReaderChanged',value=>{screenReader=value;});
  const app=AppState.addEventListener('change',state=>{if(state!=='active')clearToast();});
  return ()=>{mounted=false;accessibility.remove();app.remove();clearToast();screenReader=false;};
 },[]);
 return <ToastHost top={insets.top+spacing.sm}/>;
}
