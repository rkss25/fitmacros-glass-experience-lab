import React,{createContext,useCallback,useContext,useEffect,useRef,useState} from 'react';
import {usePathname,useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Animated,Easing,Platform,Pressable,ScrollView,Share,Text,View,useWindowDimensions} from 'react-native';
import {BarChart3,Bell,BookOpen,ChevronRight,FileSliders,NotebookPen,Plus,Pencil,Settings,Settings2,Share as ShareIcon} from 'lucide-react-native';
import {fixedModalCardFill,colors,spacing,flatSelectionColor,pressOverlayFill} from './tokens';
import {isDesktopExperience} from './platformLayout';
import {GlassSurface,SlidingSelectionFill,glassHaloStyle,useReduceTransparency} from './GlassSurface';
import {useDemo} from '../data/demo';
import {useLogging} from './LoggingModal';
import {headerTransition,calendarDateProgress} from './headerTransition';
import {usePressPop} from './usePressPop';
import {useAppearance} from './appearance';
import {EdgeBlur} from './HeaderChrome';
import {scrollBlurStrength} from './headerMaterialMath';
import {FixedModal} from './ModalPresentation';
import {MoreSheet,type MoreDestination} from './MoreSheet';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {NativeScrubTabs} from './NativeScrubTabs';
import {LiquidAccentAction} from './LiquidAccentAction';
export {GlassSurface} from './GlassSurface';

const nav=[
 {route:'/today' as const,label:'Logs',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
 {route:'/simulator' as const,label:'Simulator',Icon:FileSliders},
];
type HeaderConfig={onEdit?:()=>void;onClose?:()=>void;onCompact?:()=>void;shareText?:string};
type NavMotion={position:Animated.Value;move:(slot:number)=>void;moving:boolean;
 headerScroll:{route:string;progress:number};setHeaderScroll:(route:string,progress:number)=>void;
 registerHeader:(route:string,config:HeaderConfig)=>(()=>void);
 getHeader:(route:string)=>HeaderConfig|undefined};
const ShellScrollContext=createContext(0);
export const useShellScrollProgress=()=>useContext(ShellScrollContext);
const NavContext=createContext<NavMotion|null>(null);
type MoreNavigation={openMore:()=>void;returnToMore:()=>void;};
const MoreNavContext=createContext<MoreNavigation|null>(null);
export function useMoreNavigation(){const context=useContext(MoreNavContext);if(!context)throw new Error('More navigation not available');return context;}
export function NavMotionProvider({children}:{children:React.ReactNode}){
 useAppearance();
 const router=useRouter();
 const [moreOpen,setMoreOpen]=useState(false);
 const [headerScroll,setHeaderScrollState]=useState({route:'',progress:0});
 const setHeaderScroll=useCallback((route:string,progress:number)=>{
  const next=Math.max(0,Math.min(1,Math.round(progress*20)/20));
  setHeaderScrollState(old=>old.route===route&&old.progress===next?old:{route,progress:next});
 },[]);
 const headerRecovery=useRef<()=>void>(()=>{});
 const registerHeaderRecovery=useCallback((recover:()=>void)=>{headerRecovery.current=recover;},[]);
 const pathname=usePathname();
 const destinationAfterDismiss=useRef<MoreDestination|null>(null);
 const returnAfterPop=useRef(false);
 const openMore=useCallback(()=>setMoreOpen(true),[]);
 const returnToMore=useCallback(()=>{
  if(Platform.OS!=='ios'){
   if(router.canGoBack())router.back();else router.replace('/today');
   setMoreOpen(true);return;
  }
  if(!router.canGoBack()){router.replace('/today');setMoreOpen(true);return;}
  returnAfterPop.current=true;
  router.back();
 },[router]);
 useEffect(()=>{
  if(Platform.OS!=='ios'||!returnAfterPop.current||!nav.some(item=>item.route===pathname))return;
  // Let the existing 220ms native-stack detail pop settle before showing More.
  const handle=setTimeout(()=>{
   if(!returnAfterPop.current)return;
   returnAfterPop.current=false;setMoreOpen(true);
  },230);
  return ()=>clearTimeout(handle);
 },[pathname]);
 const openDestination=useCallback((route:MoreDestination)=>{
  if(Platform.OS==='ios'){
   destinationAfterDismiss.current=route;
   setMoreOpen(false);
  }else{setMoreOpen(false);router.push(route);}
 },[router]);
 const onMoreDismiss=useCallback(()=>{
  headerRecovery.current();
  if(Platform.OS!=='ios')return;
  const destination=destinationAfterDismiss.current;
  destinationAfterDismiss.current=null;
  if(destination)router.push(destination);
 },[router]);
 const [position]=useState(()=>new Animated.Value(0));
 const [moving,setMoving]=useState(false);
 const lastNavTarget=useRef(0);
 const handlers=useRef(new Map<string,HeaderConfig>());
 const registerHeader=useCallback((route:string,config:HeaderConfig)=>{
  handlers.current.set(route,config);
  return ()=>{if(handlers.current.get(route)===config)handlers.current.delete(route);};
 },[]);
 const getHeader=useCallback((route:string)=>handlers.current.get(route),[]);
 const move=useCallback((slot:number)=>{
  if(lastNavTarget.current===slot)return;
  lastNavTarget.current=slot;
  if(Platform.OS==='ios'){
   // NativeScrubTabs owns UI-thread animation; never animate the unused JS indicator.
   position.stopAnimation();position.setValue(slot);setMoving(false);
   return;
  }
  setMoving(true);
  Animated.timing(position,{toValue:slot,duration:285,
   easing:Easing.inOut(Easing.cubic),useNativeDriver:true})
   .start(({finished})=>{if(finished)setMoving(false);});
 },[position]);
 return <MoreNavContext.Provider value={{openMore,returnToMore}}><NavContext.Provider value={{position,move,moving,registerHeader,getHeader,headerScroll,setHeaderScroll}}>
  <View style={{flex:1}}>{children}<PersistentHeaderActions getHeader={getHeader} registerDismissRecovery={registerHeaderRecovery}/><PersistentBottomNav/>
   <MoreSheet visible={moreOpen} onClose={()=>setMoreOpen(false)} onDismissComplete={onMoreDismiss} onNavigate={openDestination}/>
  </View>
 </NavContext.Provider></MoreNavContext.Provider>;
}
function PersistentBottomNav(){
 const pathname=usePathname();
 const {width}=useWindowDimensions();
 const logging=useLogging();
 const visible=nav.some(item=>item.route===pathname)&&!isDesktopExperience(Platform.OS,width)&&!logging.isOpen;
 if(!visible)return null;
 return <NavBar active={pathname}/>;
}
function NavBar({active}:{active:string}){
 const router=useRouter(),{width}=useWindowDimensions(),insets=useSafeAreaInsets(),logging=useLogging();
 const motion=useContext(NavContext),[fallback]=useState(()=>new Animated.Value(0));
 const move=useCallback((slot:number)=>fallback.setValue(slot),[fallback]);
 const position=motion?.position??fallback,motionMove=motion?.move??move;
 const sliding=motion?.moving??false;
 const [measured,setMeasured]=useState(0);
 const {scale:plusScale,trigger:animatePlus,release:releasePlus,runAction:runPlusAction}=usePressPop({nativeGrowth:true});
 const {scale:navPress,trigger:navDown,release:navUp}=usePressPop({nativeGrowth:true});
 const selected=nav.findIndex(n=>n.route===active);
 useEffect(()=>{if(selected>=0)motionMove(selected);},[selected,motionMove]);
 const mainWidth=Math.min(480,Math.max(210,width-92));
 const itemWidth=((measured||mainWidth)-6)/4;
 const translateX=position.interpolate({inputRange:[0,3],outputRange:[0,itemWidth*3],extrapolate:'clamp'});
 // The selected material stays flat off-iOS; only its silhouette stretches as it glides.
 const navGrowthX=navPress.interpolate({inputRange:[1,1.13],
  outputRange:[1,1+16/(measured||mainWidth)],extrapolate:'clamp'});
 const navGrowthY=navPress.interpolate({inputRange:[1,1.13],
  outputRange:[1,1.018],extrapolate:'clamp'});
 const stretch=position.interpolate({inputRange:[0,.5,1,1.5,2,2.5,3],
  outputRange:[1,1.09,1,1.09,1,1.09,1],extrapolate:'clamp'});
 return <View pointerEvents="box-none" style={{position:'absolute',bottom:Math.max(insets.bottom,8)+8,
  left:12,right:12,alignItems:'center',zIndex:15}}>
  <View style={{width:'100%',maxWidth:560,flexDirection:'row',alignItems:'center',gap:9}}>
   <Animated.View testID="bottom-nav-grown-surface"
    style={{flex:1,height:65,transform:Platform.OS==='ios'?undefined:[{scaleX:navGrowthX},{scaleY:navGrowthY}]}}>
   <GlassSurface radius={35} variant="navigation" interactive
    style={{flex:1,height:65,borderRadius:35}}>
    <View testID="floating-bottom-nav" onLayout={e=>setMeasured(e.nativeEvent.layout.width)}
     style={{flex:1,borderRadius:35,overflow:Platform.OS==='ios'?'visible':'hidden'}}>
    {Platform.OS==='ios'?
     <View style={{flex:1,paddingHorizontal:3,justifyContent:'center'}}>
      <NativeScrubTabs mode="bottom" height={62}
       items={nav.map(item=>({key:item.route,label:item.label,Icon:item.Icon}))}
       selectedIndex={selected<0?0:selected}
       onSelect={index=>{const destination=nav[index];if(destination&&destination.route!==active)router.replace(destination.route);}}/>
     </View>:
     <>    <Animated.View testID="bottom-active-indicator" pointerEvents="none" style={{position:'absolute',left:3,top:4,width:itemWidth,
     height:57,borderRadius:29,transform:[{translateX},{scaleX:stretch}]}}>
     <SlidingSelectionFill radius={29} moving={sliding} testID="bottom-indicator-glass"
      style={{flex:1,borderRadius:29}}/>
    </Animated.View>
    <View style={{flex:1,flexDirection:'row',alignItems:'center',paddingHorizontal:3}}>
     {nav.map((item,index)=><Pressable key={item.route} accessibilityRole="button"
      accessibilityLabel={item.route==='/today'?'Food Log':item.label}
      accessibilityState={{selected:active===item.route}} aria-current={active===item.route?'page':undefined}
      onPressIn={navDown} onPressOut={navUp}
      onPress={()=>{motionMove(index);if(active!==item.route)router.replace(item.route);}}
      style={{flex:1,height:62,justifyContent:'center',alignItems:'center',gap:1}}>
      <item.Icon size={24} strokeWidth={2.55} color={active===item.route?colors.accent:colors.ink}/>
      <Text numberOfLines={1} style={{fontSize:11.4,fontWeight:active===item.route?'600':'500',
       color:active===item.route?colors.accent:colors.ink}}>{item.label}</Text>
     </Pressable>)}
    </View>

     </>}
    </View>
   </GlassSurface>
   </Animated.View>
   {Platform.OS==='ios'?
    <LiquidAccentAction testID="today-log-food" label="Log food" onPress={()=>logging.open()} size={62}>
     <Plus size={30} strokeWidth={2.6} color="#FFFFFF"/>
    </LiquidAccentAction>:
    <Pressable testID="today-log-food" accessibilityRole="button" accessibilityLabel="Log food"
    onPress={()=>runPlusAction(()=>logging.open())} onPressIn={animatePlus} onPressOut={releasePlus}
    style={{width:62,height:62,borderRadius:32}}>
    <Animated.View style={{width:62,height:62,borderRadius:32,transform:[{scale:plusScale}]}}>
     <GlassSurface variant="solidAccent" radius={32} interactive
      style={{width:62,height:62,borderRadius:32,alignItems:'center',justifyContent:'center'}}>
      <Plus size={30} strokeWidth={2.6} color="#FFFFFF"/>
     </GlassSurface>
    </Animated.View>
   </Pressable>
}
  </View>
 </View>;
}
export function Logo({small=false}:{small?:boolean}){
 return <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
  <View style={{width:28,height:28,borderRadius:14,backgroundColor:colors.accent,
   alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'600',fontSize:18}}>f</Text></View>
  {!small&&<Text style={{fontSize:19,fontWeight:'600',letterSpacing:-.7,color:colors.ink}}>fitmacros</Text>}
 </View>;
}
type HeaderAction='share'|'notifications'|'settings'|'close';
// The action pill stays mounted in NavMotionProvider while the screen routes change.
const standardActions:HeaderAction[]=['share','notifications','settings'];
const routeActions:Record<string,HeaderAction[]>={
 '/today':standardActions,'/insights':standardActions,
 '/library':standardActions,'/simulator':standardActions
};
const PILL_WIDTH=146,SMALL_PILL_WIDTH=52;
const nativeActionGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
function PersistentHeaderActions({getHeader,registerDismissRecovery}:{
 getHeader:(route:string)=>HeaderConfig|undefined;
 registerDismissRecovery:(recover:()=>void)=>void;
}){
 const pathname=usePathname(),insets=useSafeAreaInsets();
 const {openMore}=useMoreNavigation();
 const headerMotion=useContext(NavContext);
 const scrollProgress=headerMotion?.headerScroll.route===pathname?headerMotion.headerScroll.progress:0;
 const compactAction=Platform.OS==='ios'&&scrollProgress>=.65&&pathname!=='/today'?
  pathname==='/insights'?{label:'Edit Widgets',Icon:Pencil,onPress:()=>getHeader(pathname)?.onCompact?.()}:
  pathname==='/library'?{label:'Create',Icon:Plus,onPress:()=>getHeader(pathname)?.onCompact?.()}:
  pathname==='/simulator'?{label:'Settings',Icon:Settings2,onPress:openMore}:null:null;
 const {isDark}=useAppearance();
 const reduceTransparency=useReduceTransparency();
 const showNativeActionGlass=nativeActionGlass&&!reduceTransparency;
 const {width}=useWindowDimensions(),wide=isDesktopExperience(Platform.OS,width);
 const actions=routeActions[pathname]??[];
 const compactVisible=Boolean(compactAction);
 const [pillWidth]=useState(()=>new Animated.Value(PILL_WIDTH));
 const [activeHeaderAction,setActiveHeaderAction]=useState<HeaderAction|null>(null);
 const [headerHoldLabel,setHeaderHoldLabel]=useState<string|null>(null);
 const consumedHeaderHold=useRef<HeaderAction|null>(null);
 // Specialized pill geometry stays here; shared glass motion owns its recovery.
 const {scale,shine,trigger,release,cancel}=usePressPop({
  nativeGrowth:true,onRest:()=>setActiveHeaderAction(null)
 });
 const cancelRef=useRef(cancel);
 useEffect(()=>{cancelRef.current=cancel;},[cancel]);
 useEffect(()=>{
  registerDismissRecovery(()=>cancelRef.current());
  return ()=>registerDismissRecovery(()=>{});
 },[registerDismissRecovery]);
 const headerScaleX=scale.interpolate({inputRange:[1,1.13],outputRange:[1,1+16/PILL_WIDTH],extrapolate:'clamp'});
 const headerScaleY=scale.interpolate({inputRange:[1,1.13],outputRange:[1,1.018],extrapolate:'clamp'});
 const [notice,setNotice]=useState<'notifications'|null>(null);
 const [notifications,setNotifications]=useState([
  {id:'summary',title:'Your Daily Summary Is Ready',body:'Review your Food Log and nutrition progress.',when:'Today'},
  {id:'streak',title:'Keep Your Logging Streak Going',body:'Your next meal log is only a few taps away.',when:'Yesterday'},
  {id:'welcome',title:'Welcome to fitmacros',body:'Explore your goals, Insights and Food Log.',when:'Earlier'}
 ]);
 useEffect(()=>{
  if(!actions.length)return;
  const target=headerHoldLabel?
   Math.max(86,Math.min(196,52+headerHoldLabel.length*7.2)):compactVisible?SMALL_PILL_WIDTH:
   actions.length===1?SMALL_PILL_WIDTH:PILL_WIDTH;
  Animated.spring(pillWidth,{toValue:target,useNativeDriver:false,friction:13,tension:110}).start();
 },[actions.length,compactVisible,headerHoldLabel,pillWidth]);
 if(!actions.length)return null;
 const handle=(action:HeaderAction)=>{
  const header=getHeader(pathname);
  if(action==='settings')openMore();
  if(action==='close')header?.onClose?.();
  if(action==='notifications')setNotice('notifications');
  if(action==='share'){
   const message=header?.shareText??'https://fitmacros-glass-experience-lab.vercel.app';
   const share=async()=>{
    try{
     if(Platform.OS!=='web'){await Share.share({message});return;}
     if(typeof navigator!=='undefined'&&typeof navigator.share==='function'){
      await navigator.share({title:'fitmacros',text:message});return;
     }
     if(typeof navigator!=='undefined'&&navigator.clipboard?.writeText){
      await navigator.clipboard.writeText(message);
     }
    }catch{/* Share cancellation or clipboard denial does not display a temporary toast. */}
    // onPress calls release BEFORE starting Share. Never reset again from an
    // old async Share completion: it could interrupt a newer header press.
   };
   void share();
  }
 };
 const short=actions.length===1||Boolean(compactAction);

 const right=wide?Math.max(30,(width-244-1160)/2+30):spacing.screen;
 const buttonStyle={width:44,height:44,borderRadius:22,justifyContent:'center' as const,alignItems:'center' as const};
 const buttons=[
  {action:'share' as const,label:'Share',Icon:ShareIcon},
  {action:'notifications' as const,label:'Notifications',Icon:Bell},
  {action:'settings' as const,label:'Settings',Icon:Settings}
 ];
 const renderButton=({action,label,Icon}:{action:'share'|'notifications'|'settings';label:string;Icon:typeof ShareIcon})=>
  <Pressable key={action} accessibilityRole="button" accessibilityLabel={label} disabled={short&&action!=='settings'}
   onPressIn={()=>{consumedHeaderHold.current=null;setActiveHeaderAction(action);trigger();}}
   onLongPress={Platform.OS==='ios'?()=>{
    consumedHeaderHold.current=action;setHeaderHoldLabel(label);
   }:undefined}
   delayLongPress={360}
   // A long-hold previews the action. Lifting the finger must never activate it.
   onPressOut={()=>{release();if(Platform.OS==='ios')setHeaderHoldLabel(null);}}
   onPress={()=>{release();if(Platform.OS==='ios'&&consumedHeaderHold.current===action)return;handle(action);}}
   style={showNativeActionGlass?{flex:1,justifyContent:'center',alignItems:'center',opacity:headerHoldLabel?0:1}:
    {...buttonStyle,opacity:headerHoldLabel?0:1}}>
   {activeHeaderAction===action&&<Animated.View pointerEvents="none" testID={'header-action-shine-'+action}
    style={{position:'absolute',width:39,height:39,borderRadius:20,alignSelf:'center',
     backgroundColor:pressOverlayFill,opacity:shine}}/>}
   <Icon color={colors.ink} size={21} strokeWidth={2.35}/>
  </Pressable>;
 const renderCompact=()=>compactAction?<Pressable accessibilityRole="button" accessibilityLabel={compactAction.label}
  onPressIn={()=>{consumedHeaderHold.current=null;trigger();}}
  onLongPress={()=>{consumedHeaderHold.current='close';setHeaderHoldLabel(compactAction.label);}}
  delayLongPress={360} onPressOut={()=>{release();setHeaderHoldLabel(null);}}
  onPress={()=>{if(consumedHeaderHold.current==='close')return;compactAction.onPress();}}
  style={{height:44,width:44,alignItems:'center',justifyContent:'center',opacity:headerHoldLabel?0:1}}>
  <compactAction.Icon color={colors.ink} size={22} strokeWidth={2.35}/>
 </Pressable>:null;
 return <View pointerEvents="box-none" style={{position:'absolute',top:0,left:0,right:0,
  height:Math.max(insets.top,8)+(Platform.OS==='ios'?74:70),zIndex:30,elevation:30}}>
  <Animated.View testID="header-action-pill" style={[{position:'absolute',top:Math.max(insets.top,8)+(Platform.OS==='ios'?11:5),
   right,width:pillWidth,height:52,borderRadius:30,overflow:'visible',
   transform:showNativeActionGlass?undefined:[{scaleX:headerScaleX},{scaleY:headerScaleY}]},
   !showNativeActionGlass?glassHaloStyle():null]}>
   {showNativeActionGlass?
    <GlassView glassEffectStyle="regular" isInteractive colorScheme={isDark?'dark':'light'}
     style={{width:'100%',height:52,borderRadius:26}}>
     <View style={{flex:1,flexDirection:'row',gap:2,padding:4,
      alignItems:'center',justifyContent:'center'}}>
      {compactAction?renderCompact():buttons.map(renderButton)}
      {headerHoldLabel&&<View pointerEvents="none" style={{
       position:'absolute',top:0,bottom:0,left:3,right:3,
       justifyContent:'center',alignItems:'center'}}>
       <Text numberOfLines={1} style={{fontSize:13.5,fontWeight:'600',color:colors.ink}}>{headerHoldLabel}</Text>
      </View>}
     </View>
    </GlassView>:
    <GlassSurface radius={30} interactive halo={false}
     style={{width:'100%',height:52,borderRadius:30}}>
     <View style={{width:'100%',height:52,borderRadius:30,overflow:'hidden'}}>
      <View style={{flexDirection:'row',gap:2,padding:4,height:52,
       width:Platform.OS==='ios'?'100%':PILL_WIDTH,
       alignItems:'center',justifyContent:'center'}}>
       {Platform.OS==='ios'&&compactAction?renderCompact():buttons.map(renderButton)}
       {Platform.OS==='ios'&&headerHoldLabel&&<View pointerEvents="none" style={{
        position:'absolute',top:0,bottom:0,left:3,right:3,
        justifyContent:'center',alignItems:'center'}}>
        <Text numberOfLines={1} style={{fontSize:13.5,fontWeight:'600',color:colors.ink}}>{headerHoldLabel}</Text>
       </View>}
      </View>
     </View>
    </GlassSurface>}
     </Animated.View>
  <FixedModal visible={notice==='notifications'} title="Notifications" rightAction="erase"
   onErase={()=>setNotifications([])} eraseDisabled={notifications.length===0}
   onClose={()=>setNotice(null)}
   onDismissComplete={cancel}
   testID="notifications-fixed-modal">
   {notifications.length?<View style={{gap:10,paddingBottom:20}}>
    {notifications.map(item=><View key={item.id} style={{backgroundColor:fixedModalCardFill,
     borderRadius:18,padding:16,gap:6}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{item.title}</Text>
     <Text style={{fontSize:13,lineHeight:20,color:colors.muted}}>{item.body}</Text>
     <Text style={{fontSize:11.5,color:colors.quiet}}>{item.when}</Text>
    </View>)}
   </View>:<View testID="notifications-empty" style={{alignItems:'center',
    justifyContent:'center',minHeight:320,gap:10}}>
    <Bell size={38} color={colors.muted}/>
    <Text style={{fontSize:18,fontWeight:'600',color:colors.ink}}>All Caught Up</Text>
    <Text style={{fontSize:13,color:colors.muted}}>You have no notifications.</Text>
   </View>}
  </FixedModal>

 </View>;
}
export function ScreenHeader({route,title,actions=[],onEdit,onClose,shareText,subtitle,compact=false,progress,dateProgress,contextAction}:{
 route:'/today'|'/insights'|'/library'|'/simulator';
 title:string;actions?:HeaderAction[];onEdit?:()=>void;onClose?:()=>void;shareText?:string;
 subtitle?:string;compact?:boolean;progress?:number;dateProgress?:number;
 contextAction?:{label:string;onPress:()=>void};
}){
 const motion=useContext(NavContext),registerHeader=motion?.registerHeader;
 useEffect(()=>{
  if(!registerHeader)return;
  return registerHeader(route,{onEdit,onClose,onCompact:contextAction?.onPress,shareText});
 },[registerHeader,route,onEdit,onClose,contextAction,shareText]);
 const motionState=headerTransition((progress??0)*170);
 const compactVisibility=progress===undefined?1:((dateProgress??motionState.dateOpacity)>0?1:0);
 const contextVisibility=Math.max(0,Math.min(1,((progress??0)*170-38)/56));
 if(Platform.OS==='ios')return <View testID="native-main-header"
  style={{height:74,flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
  <View style={{flex:1,justifyContent:'center',gap:3,minWidth:0}}>
   <Text accessibilityRole="header" numberOfLines={1}
    style={{fontSize:progress!==undefined&&progress>.45?21:25,fontWeight:'600',
     letterSpacing:-.6,color:colors.ink}}>{title}</Text>
   {subtitle&&<Text testID="compact-header-date" numberOfLines={1}
    style={{fontSize:12.5,lineHeight:18,color:colors.muted}}>{subtitle}</Text>}
  </View>
  <View pointerEvents="none" style={{width:PILL_WIDTH,height:52}}/>
 </View>;
 return <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',
  gap:spacing.sm,minHeight:62}}>
  <View style={{flex:1,height:62,justifyContent:'center'}}>
   <Animated.Text numberOfLines={1} style={{fontSize:progress!==undefined?26-6*motionState.title:compact?20:26,
    fontWeight:'600',letterSpacing:-.7,color:colors.ink,
    transform:[{translateY:progress!==undefined?-8*motionState.title:0}]}}>{title}</Animated.Text>
   {contextAction&&<Pressable testID="compact-insights-edit" accessibilityRole="button"
    accessibilityLabel={contextAction.label} disabled={contextVisibility<.95} onPress={contextAction.onPress}
    pointerEvents={contextVisibility<.95?'none':'auto'}
    style={{position:'absolute',top:33,left:0,minHeight:44,justifyContent:'center',
     opacity:contextVisibility,transform:[{translateY:(1-contextVisibility)*5}]}}>
    <Text style={{fontSize:16,fontWeight:'400',color:colors.accent}}>{contextAction.label}</Text>
   </Pressable>}
   {subtitle&&compactVisibility>0&&<Animated.Text
    testID="compact-header-date" numberOfLines={1} style={{position:'absolute',top:39,left:0,right:0,
     fontSize:12,lineHeight:17,color:colors.ink,
     opacity:1,
     transform:[{translateY:0}]}}>
    {subtitle}
   </Animated.Text>}
  </View>
  {actions.length>0&&<View pointerEvents="none" style={{width:PILL_WIDTH,height:52}}/>}
 </View>;
}
function DesktopSidebar({active}:{active:string}){
 const router=useRouter(),logging=useLogging();
 return <View style={{width:244,backgroundColor:colors.paper,paddingTop:35,paddingHorizontal:18,
  borderRightWidth:1,borderRightColor:'rgba(24,44,32,.07)',gap:28}}>
  <Logo/>
  <View style={{gap:5}}>
   {nav.map(item=><Pressable key={item.route} accessibilityRole="button"
    accessibilityState={{selected:active===item.route}} onPress={()=>router.replace(item.route)}
    style={{minHeight:50,borderRadius:15,flexDirection:'row',alignItems:'center',paddingHorizontal:13,gap:12,
     backgroundColor:active===item.route?flatSelectionColor:'transparent'}}>
    <item.Icon size={20} strokeWidth={2} color={active===item.route?colors.accent:colors.ink}/>
    <Text style={{fontSize:15,fontWeight:active===item.route?'600':'500',
     color:active===item.route?colors.accent:colors.ink}}>{item.route==='/today'?'Logs':item.label}</Text>
   </Pressable>)}
  </View>
  <Pressable accessibilityRole="button" accessibilityLabel="Log food" onPress={()=>logging.open()}
   style={{minHeight:49,borderRadius:16,backgroundColor:colors.accent,flexDirection:'row',
    alignItems:'center',justifyContent:'center',gap:9}}>
   <Plus size={19} color="#FFFFFF"/>
   <Text style={{fontSize:15,fontWeight:'600',color:'#FFFFFF'}}>Log Food</Text>
  </Pressable>
  <View style={{flex:1}}/>
  <Text style={{color:colors.muted,fontSize:12,marginBottom:20}}>fitmacros · Coach workspace preview</Text>
 </View>;
}
export function Shell({active,children,stickyHeader}:{active:string;children:React.ReactNode;stickyHeader?:React.ReactNode|((progress:number,dateProgress:number)=>React.ReactNode)}){
 const {width}=useWindowDimensions(),insets=useSafeAreaInsets(),{storageError}=useDemo();
 const focused=active==='/food-log'||active==='/manual'||active==='/metric';
 const wide=isDesktopExperience(Platform.OS,width);
 const [scrollY,setScrollY]=useState(0);
 const motion=useContext(NavContext);
 const nativeHeader=Platform.OS==='ios'&&Boolean(stickyHeader);
 const headerBottom=Math.max(insets.top,8)+74;
 const contentTop=nativeHeader?headerBottom+14:
  stickyHeader?Math.max(78,insets.top+67):wide?34:Math.max(8,insets.top);
 // Top blur extends beyond the title/action pill, then falls off continuously.
 // Geometry: progressive concealment ends just before the date strip starts.
 const fadeBottom=nativeHeader?headerBottom:contentTop-10;
 // No blur at rest. Gradually diffuse only when scrolling content reaches the header.
 const blurStrength=scrollBlurStrength(scrollY,0,28);
 const dateProgress=calendarDateProgress(scrollY,contentTop,72,fadeBottom);
 return <View style={{flex:1,backgroundColor:colors.canvas,flexDirection:wide?'row':'column'}}>
  {wide&&<DesktopSidebar active={active}/>}
  <View style={{flex:1}}>
  <ScrollView testID="screen-scroll" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
   style={{flex:1}}
   scrollEventThrottle={16} onScroll={e=>{
     if(!stickyHeader)return;
     const y=e.nativeEvent.contentOffset.y;
     // Native header state saturates before 240pt; stop long-scroll page re-renders.
     if(Platform.OS==='ios'){
      const next=Math.min(240,Math.max(0,Math.round(y)));
      setScrollY(previous=>previous===next?previous:next);
      motion?.setHeaderScroll(active,next/170);
     }else setScrollY(y);
    }}
   contentContainerStyle={{paddingHorizontal:wide?30:spacing.screen,
    paddingTop:contentTop,
    paddingBottom:focused?spacing.xxl:wide?44:Math.max(insets.bottom,8)+126,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:wide?1160:900}}>
   {storageError&&<View style={{padding:12,backgroundColor:colors.paper,borderRadius:12,marginBottom:12}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
   </View>}
   <ShellScrollContext.Provider value={Math.max(0,Math.min(1,scrollY/170))}>{children}</ShellScrollContext.Provider>
  </ScrollView>
  {stickyHeader&&<View style={{position:'absolute',top:0,left:0,right:0,zIndex:12,
   paddingTop:Math.max(insets.top,8),paddingBottom:nativeHeader?0:3,
   paddingHorizontal:wide?30:spacing.screen,
   borderBottomWidth:nativeHeader&&scrollY>8?1:0,borderBottomColor:colors.line}}
   pointerEvents="box-none">
   <EdgeBlur edge="top" height={fadeBottom} strength={blurStrength}/>
   {nativeHeader&&scrollY>8&&nativeActionGlass&&<View pointerEvents="none"
    style={{position:'absolute',top:0,left:0,right:0,height:fadeBottom,
     backgroundColor:colors.canvas,opacity:.90}}/>}
   <View style={{width:'100%',maxWidth:wide?1160:900,alignSelf:'center'}}>{typeof stickyHeader==='function'?stickyHeader(Math.max(0,Math.min(1,scrollY/170)),dateProgress):stickyHeader}</View>
  </View>}
   </View>
 </View>;
}
export function TextLink({title,route}:{title:string;route:Href}){
 const router=useRouter();
 return <Pressable accessibilityRole="link" onPress={()=>router.push(route)}
  style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:4}}>
  <Text style={{color:colors.accent,fontWeight:'600',fontSize:14}}>{title}</Text>
  <ChevronRight color={colors.accent} size={17}/>
 </Pressable>;
}
