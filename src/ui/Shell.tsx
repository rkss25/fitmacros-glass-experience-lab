import React,{createContext,memo,useCallback,useContext,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {usePathname,useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Animated,Easing,Platform,Pressable,ScrollView,Share,Text,View,useWindowDimensions} from 'react-native';
import {BarChart3,Bell,BookOpen,ChevronRight,Ellipsis,NotebookPen,Pen,Plus,Settings,Settings2,SlidersHorizontal,SquarePen,Share as ShareIcon,type LucideIcon} from 'lucide-react-native';
import {fixedModalCardFill,colors,spacing,radii,textRoles} from './tokens';
import {isDesktopExperience} from './platformLayout';
import {GlassSurface,SlidingSelectionFill} from './GlassSurface';
import {GroupedMenu,sharedMenuRowStyle} from './ContextualMenu';
import {useDemo} from '../data/demo';
import {useLogging} from './LoggingModal';
import {headerTransition,calendarDateProgress} from './headerTransition';
import {headerRegistrationKey} from './headerRegistration';
import {usePressPop} from './usePressPop';
import {motion} from './interactionMotion';
import {useAppearance} from './appearance';
import {EdgeBlur} from './HeaderChrome';
import {scrollBlurStrength,MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT,HEADER_ACTION_SIZE,HEADER_ACTION_GAP,HEADER_ACTION_GROUP_INSET,headerPillWidth,centeredHeaderOffset,headerTitlePresentation,publishHeaderPillBounds,clearHeaderPillBounds} from './headerMaterialMath';
import {HeaderActionGlyph} from './HeaderActionGlyph';
import {FixedModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {NativeAdaptiveHeader} from './NativeAdaptiveHeader';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
export {GlassSurface} from './GlassSurface';

const nav=[
 {route:'/today' as const,label:'Logs',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
 {route:'/outlook' as const,label:'Outlook',Icon:SlidersHorizontal},
];
export type HeaderMenuAction={label:string;onPress:()=>void;destructive?:boolean;Icon?:LucideIcon;systemImage?:'calendar'|'trash'|'doc.on.doc'|'carrot'|'frying.pan'|'fork.knife'|'plus'};
type HeaderConfig={onEdit?:()=>void;onClose?:()=>void;onCompact?:()=>void;shareText?:string;menuActions?:HeaderMenuAction[]};
type NavMotion={position:Animated.Value;move:(slot:number)=>void;moving:boolean;
 headerScroll:{route:string;progress:number};setHeaderScroll:(route:string,progress:number)=>void;
 registerHeader:(route:string,config:HeaderConfig)=>(()=>void);
 getHeader:(route:string)=>HeaderConfig|undefined;
 lastMainRoute:React.MutableRefObject<'/today'|'/insights'|'/outlook'|'/library'>};
const ShellScrollContext=createContext(0);
export const useShellScrollProgress=()=>useContext(ShellScrollContext);
const NavContext=createContext<NavMotion|null>(null);
type MoreNavigation={openMore:()=>void;returnToMore:()=>void;};
const MoreNavContext=createContext<MoreNavigation|null>(null);
export function useMoreNavigation(){const context=useContext(MoreNavContext);if(!context)throw new Error('More navigation not available');return context;}
export function useLastMainRoute(){return useContext(NavContext)?.lastMainRoute.current??'/today';}
export function NavMotionProvider({children}:{children:React.ReactNode}){
 useAppearance();
 const router=useRouter();
 const [headerScroll,setHeaderScrollState]=useState({route:'',progress:0});
 const setHeaderScroll=useCallback((route:string,progress:number)=>{
  const next=Math.max(0,Math.min(1,Math.round(progress*20)/20));
  setHeaderScrollState(old=>old.route===route&&old.progress===next?old:{route,progress:next});
 },[]);
 const headerRecovery=useRef<()=>void>(()=>{});
 const registerHeaderRecovery=useCallback((recover:()=>void)=>{headerRecovery.current=recover;},[]);
 const pathname=usePathname();
 const lastMainRoute=useRef<'/today'|'/insights'|'/outlook'|'/library'>('/today');
 useEffect(()=>{if(pathname==='/today'||pathname==='/insights'||pathname==='/outlook'||pathname==='/library')lastMainRoute.current=pathname;},[pathname]);
 const openMore=useCallback(()=>router.push('/settings-hub'),[router]);
 const returnToMore=useCallback(()=>{
  if(router.canGoBack())router.back();else router.replace('/settings-hub');
 },[router]);
 const [position]=useState(()=>new Animated.Value(0));
 const [moving,setMoving]=useState(false);
 const lastNavTarget=useRef(0);
 const handlers=useRef(new Map<string,HeaderConfig>());
 // The system menu must receive actions registered after the header mounts.
 // Notify only the menu host; do not refresh the entire page on registration.
 const headerSubscribers=useRef(new Set<()=>void>());
 const subscribeHeader=useCallback((listener:()=>void)=>{
  headerSubscribers.current.add(listener);
  return ()=>{headerSubscribers.current.delete(listener);};
 },[]);
 const registerHeader=useCallback((route:string,config:HeaderConfig)=>{
  handlers.current.set(route,config);
  headerSubscribers.current.forEach(listener=>listener());
  return ()=>{
   if(handlers.current.get(route)===config){
    handlers.current.delete(route);
    headerSubscribers.current.forEach(listener=>listener());
   }
  };
 },[]);
 const getHeader=useCallback((route:string)=>handlers.current.get(route),[]);
 const move=useCallback((slot:number)=>{
  if(lastNavTarget.current===slot)return;
  lastNavTarget.current=slot;
  setMoving(true);
  Animated.timing(position,{toValue:slot,duration:285,
   easing:Easing.inOut(Easing.cubic),useNativeDriver:true})
   .start(({finished})=>{if(finished)setMoving(false);});
 },[position]);
 return <MoreNavContext.Provider value={{openMore,returnToMore}}><NavContext.Provider value={{position,move,moving,registerHeader,getHeader,headerScroll,setHeaderScroll,lastMainRoute}}>
  <View style={{flex:1}}>{children}<PersistentHeaderActions getHeader={getHeader} subscribeHeader={subscribeHeader} registerDismissRecovery={registerHeaderRecovery}/><PersistentBottomNav/>
  </View>
 </NavContext.Provider></MoreNavContext.Provider>;
}
function PersistentBottomNav(){
 const pathname=usePathname();
 const {width}=useWindowDimensions();
 const logging=useLogging();
 // Native iOS owns the four regular destinations and system-prominent Plus.
 const visible=Platform.OS!=='ios'&&nav.some(item=>item.route===pathname)&&!isDesktopExperience(Platform.OS,width)&&!logging.isOpen;
 if(Platform.OS==='ios')return null;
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
 const {scale:navPress,trigger:navDown,release:navUp,cancel:navCancel}=usePressPop({nativeGrowth:true});
 const {scale:plusScale,trigger:plusDown,release:plusUp,cancel:plusCancel,runAction:runPlus}=usePressPop({nativeGrowth:true});
 const selected=nav.findIndex(n=>n.route===active);
 useEffect(()=>{if(selected>=0)motionMove(selected);},[selected,motionMove]);
 const mainWidth=Math.max(0,Math.min(560,width-24));
 const separatePlusWidth=64,navGap=16;
 const trackWidth=Math.max(176,mainWidth-separatePlusWidth-navGap);
 const itemWidth=((measured||trackWidth)-6)/nav.length;
 const translateX=position.interpolate({inputRange:[0,nav.length-1],
  outputRange:[0,itemWidth*(nav.length-1)],extrapolate:'clamp'});
 const navGrowthX=navPress.interpolate({inputRange:[1,1.025],
  outputRange:[1,1+16/(measured||trackWidth)],extrapolate:'clamp'});
 const navGrowthY=navPress.interpolate({inputRange:[1,1.025],
  outputRange:[1,1.018],extrapolate:'clamp'});
 return <View pointerEvents="box-none" style={{position:'absolute',bottom:Math.max(insets.bottom,8)+8,
  left:12,right:12,alignItems:'center',zIndex:15}}>
  <View pointerEvents="box-none" style={{width:'100%',maxWidth:560,height:65,
   flexDirection:'row',alignItems:'center',gap:navGap}}>
   <View pointerEvents="box-none" style={{flex:1,height:65}}>
    {/* One four-route capsule with fixed hitboxes; Plus is a separate sibling. */}
    <Animated.View testID="bottom-nav-grown-surface" pointerEvents="none" accessible={false}
     accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
     style={{width:'100%',height:65,
      transform:[{scaleX:navGrowthX},{scaleY:navGrowthY}]}}>
     <GlassSurface radius={35} variant="navigation" interactive={false}
      style={{flex:1,height:65,borderRadius:35}}>
      <View testID="floating-bottom-nav" onLayout={e=>setMeasured(e.nativeEvent.layout.width)}
       style={{flex:1,borderRadius:35,overflow:'hidden'}}>
       <Animated.View testID="bottom-active-indicator" pointerEvents="none"
        style={{position:'absolute',left:3,top:4,width:itemWidth,height:57,borderRadius:29,
         transform:[{translateX}]}}>
        <SlidingSelectionFill radius={29} moving={sliding} testID="bottom-indicator-glass"
         style={{flex:1,borderRadius:29}}/>
       </Animated.View>
       <View pointerEvents="none" style={{flex:1,flexDirection:'row',alignItems:'center',paddingHorizontal:3}}>
        {nav.map(item=><View key={item.route} style={{flex:1,height:62,justifyContent:'center',
         alignItems:'center',gap:1}}>
         <item.Icon size={24} strokeWidth={2.55}
          color={active===item.route?colors.accent:colors.ink}/>
         {item.label?<Text numberOfLines={1} style={{fontSize:11.4,fontWeight:'500',
          color:active===item.route?colors.accent:colors.ink}}>{item.label}</Text>:null}
        </View>)}
       </View>
      </View>
     </GlassSurface>
    </Animated.View>
    <View testID="bottom-nav-hit-targets" pointerEvents="box-none"
     style={{position:'absolute',top:0,width:'100%',height:65}}>
     <View style={{flex:1,flexDirection:'row',alignItems:'center',paddingHorizontal:3}}>
      {nav.map((item,index)=><Pressable key={item.route} accessibilityRole="button"
       accessibilityLabel={item.route==='/today'?'Food Log':item.label}
       accessibilityState={{selected:active===item.route}}
       aria-current={active===item.route?'page':undefined}
       onPressIn={navDown} onPressOut={navUp} onTouchCancel={navCancel}
       onPress={()=>{motionMove(index);if(active!==item.route)router.replace(item.route);}}
       style={{flex:1,height:62,justifyContent:'center',alignItems:'center'}}/>)}
     </View>
    </View>
   </View>
   <Pressable testID="bottom-separated-log-action" accessibilityRole="button"
    accessibilityLabel="Log food" accessibilityHint="Open the full-page food logger"
    onPressIn={plusDown} onPressOut={plusUp} onTouchCancel={plusCancel}
    onPress={()=>runPlus(()=>logging.open())}
    style={{width:separatePlusWidth,height:65,alignItems:'center',justifyContent:'center'}}>
    <Animated.View style={{width:separatePlusWidth,height:65,
     transform:[{scale:plusScale}]}}>
     <GlassSurface variant="navigation" radius={33}
      style={{width:separatePlusWidth,height:65,borderRadius:33,
       alignItems:'center',justifyContent:'center'}}>
      <Plus size={28} strokeWidth={2.5} color={colors.ink}/>
     </GlassSurface>
    </Animated.View>
   </Pressable>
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
type HeaderAction='share'|'notifications'|'settings'|'more'|'edit'|'configure'|'create'|'close';
// The action pill stays mounted in NavMotionProvider while screen routes change.
const routeActions:Record<string,HeaderAction[]>={
 '/today':['share','notifications','settings','more'],
 '/insights':['edit'],
 '/outlook':['configure'],
 '/library':['create']
};
const nativeActionGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
const PersistentHeaderActions=memo(function PersistentHeaderActions({getHeader,subscribeHeader,registerDismissRecovery}:{
 getHeader:(route:string)=>HeaderConfig|undefined;
 subscribeHeader:(listener:()=>void)=>(()=>void);
 registerDismissRecovery:(recover:()=>void)=>void;
}){
 const pathname=usePathname(),insets=useSafeAreaInsets();
 const router=useRouter();
 // Never dispatch a stale fallback action after a route change.
 const latestHeaderPath=useRef(pathname);
 useLayoutEffect(()=>{latestHeaderPath.current=pathname;},[pathname]);
 useAppearance();
 // Native SwiftUI owns Reduce Transparency, instead of the old RN-glass path.
 const showNativeActionGlass=nativeActionGlass;
 const {width,height}=useWindowDimensions(),wide=isDesktopExperience(Platform.OS,width);
 const actions=useMemo(()=>routeActions[pathname]??[],[pathname]);
 const pillWidth=headerPillWidth(actions.length);
 // Fallback ONLY: RN animates the one glass capsule on web, PWA, Android
 // and reduced-transparency iOS. Normal iOS owns its capsule in SwiftUI.
 const [glassWidth]=useState(()=>new Animated.Value(headerPillWidth(actions.length||1)));
 const [actionOpacity]=useState(()=>new Animated.Value(1));
 const previousPillWidth=useRef(pillWidth);
 // Never keep actions from a previous route tappable while the one shared
 // capsule settles. The current route's buttons are right-aligned inside its
 // animated width; only current-route actions receive input while it settles.
 useEffect(()=>{
  if(!actions.length)return;
  if(showNativeActionGlass){
   previousPillWidth.current=pillWidth;
   glassWidth.stopAnimation();actionOpacity.stopAnimation();
   glassWidth.setValue(pillWidth);actionOpacity.setValue(1);
   return;
  }
  // Only a real width change should morph/dim glyphs. Same-count route
  // navigation must never flash the existing material with a .65 reset.
  if(previousPillWidth.current===pillWidth)return;
  previousPillWidth.current=pillWidth;
  glassWidth.stopAnimation();actionOpacity.stopAnimation();
  actionOpacity.setValue(.65);
  Animated.timing(glassWidth,{toValue:pillWidth,duration:220,easing:Easing.out(Easing.cubic),useNativeDriver:false}).start();
  Animated.timing(actionOpacity,{toValue:1,duration:165,useNativeDriver:true}).start();
  return ()=>{glassWidth.stopAnimation();actionOpacity.stopAnimation();};
 },[glassWidth,actionOpacity,pillWidth,showNativeActionGlass,actions.length]);
 useEffect(()=>{
  if(!actions.length)clearHeaderPillBounds();
 },[actions.length]);
 useEffect(()=>()=>clearHeaderPillBounds(),[]);
 const [menuState,setMenuState]=useState({route:pathname,open:false});
 const menuPressPending=useRef(false);
 // A guarded adjustment during render closes an old route's popup before its
 // next paint. Effects must not synchronously set state (React hooks lint).
 if(menuState.route!==pathname){
  setMenuState({route:pathname,open:false});
 }
 const menuOpen=!showNativeActionGlass&&menuState.route===pathname&&menuState.open;
 const [,refreshHeaderActions]=useState(0);
 useLayoutEffect(()=>{
  const notify=()=>refreshHeaderActions(value=>value+1);
  const unsubscribe=subscribeHeader(notify);
  // Install the subscription before the native Menu can paint: the screen
  // may already have registered its first set of actions this commit.
  notify();
  return unsubscribe;
 },[subscribeHeader]);
 const menuItems=getHeader(pathname)?.menuActions??[];
 // One shared ordinary press controller dispatches immediately, while
 // transparent 44pt hitboxes stay stationary throughout the visual response.
 const {scale,trigger,release,cancel,runAction}=usePressPop({
  minimumMs:motion.pressRelease,nativeImmediate:showNativeActionGlass,
  queueActions:true,nativeGrowth:true
 });
 const cancelRef=useRef(cancel);
 useEffect(()=>{cancelRef.current=cancel;},[cancel]);
 // Route and material switches restore the old action before a new one can be pressed.
 useEffect(()=>{menuPressPending.current=false;if(!showNativeActionGlass)cancelRef.current();},[pathname,showNativeActionGlass]);
 useEffect(()=>{
  registerDismissRecovery(()=>cancelRef.current());
  return ()=>registerDismissRecovery(()=>{});
 },[registerDismissRecovery]);
 const [notice,setNotice]=useState<'notifications'|null>(null);
 const [notifications,setNotifications]=useState([
  {id:'summary',title:'Your Daily Summary Is Ready',body:'Review your Food Log and nutrition progress.',when:'Today'},
  {id:'streak',title:'Keep Your Logging Streak Going',body:'Your next meal log is only a few taps away.',when:'Yesterday'},
  {id:'welcome',title:'Welcome to fitmacros',body:'Explore your goals, Insights and Food Log.',when:'Earlier'}
 ]);
 if(!actions.length)return null;
 const handle=(action:HeaderAction)=>{
  const header=getHeader(pathname);
  if(action==='more'||action==='create')setMenuState(current=>({route:pathname,open:current.route===pathname?!current.open:true}));
  if(action==='settings')router.push('/settings-hub');
  if(action==='edit'||action==='configure')header?.onCompact?.();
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

 const right=wide?Math.max(30,(width-244-1160)/2+30):spacing.screen;
 const buttonStyle={width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE,borderRadius:HEADER_ACTION_SIZE/2,justifyContent:'center' as const,alignItems:'center' as const};
 const allButtons:{action:HeaderAction;label:string;Icon:LucideIcon}[]=[
  {action:'share',label:'Share',Icon:ShareIcon},
  {action:'notifications',label:'Notifications',Icon:Bell},
  {action:'settings',label:'Settings',Icon:Settings},
  {action:'more',label:'More actions',Icon:Ellipsis},
  {action:'edit',label:'Edit widgets',Icon:Pen},
  {action:'configure',label:'Configure Outlook',Icon:Settings2},
  {action:'create',label:'Create in Library',Icon:SquarePen}
 ];
 const buttons=allButtons.filter(button=>actions.includes(button.action));
 // Visible icons belong to the ONE glass material; transparent Pressables
 // are a separate, untransformed layer so motion never changes hit geometry.
 const renderHeaderGlyph=({action,Icon}:{action:HeaderAction;Icon:LucideIcon})=>
  <View key={action} testID={'header-press-region-'+action} pointerEvents="none"
   style={buttonStyle}>
   <HeaderActionGlyph Icon={Icon}/>
  </View>;
 const renderButton=({action,label}:{action:HeaderAction;label:string})=>
  <Pressable key={action} accessibilityRole="button" accessibilityLabel={label}
   onPressIn={trigger} onPressOut={release} onTouchCancel={cancel}
   onPress={()=>{
    // Browser Share/clipboard requires the original user activation.
    if(action==='share'){release();handle(action);return;}
    // One callback per activation; later deliberate taps remain responsive.
    if(action==='more'||action==='create'){
     if(menuPressPending.current)return;
     menuPressPending.current=true;
     runAction(()=>{menuPressPending.current=false;
      if(latestHeaderPath.current===pathname)handle(action);});
     return;
    }
    runAction(()=>{if(latestHeaderPath.current===pathname)handle(action);});
   }}
   style={buttonStyle}/>;
 const notificationContent=(<>
  {notifications.length?<View style={{backgroundColor:fixedModalCardFill,
   borderRadius:radii.row,overflow:'hidden',marginBottom:spacing.md}}>
   {notifications.map((item,index)=><View key={item.id}>
    {index>0?<View style={{height:1,backgroundColor:colors.line,marginHorizontal:spacing.md}}/>:null}
    <View style={{paddingHorizontal:spacing.base,paddingVertical:spacing.md,gap:5}}>
     <View style={{flexDirection:'row',alignItems:'flex-start',gap:spacing.sm}}>
      <Text style={{flex:1,...textRoles.pageRowLabel,fontWeight:'500',color:colors.ink}}>{item.title}</Text>
      <Text style={{fontSize:12,color:colors.quiet,marginTop:2,flexShrink:0}}>{item.when}</Text>
     </View>
     <Text style={{...textRoles.pageRowSubtitle,lineHeight:19,color:colors.muted}}>{item.body}</Text>
    </View>
   </View>)}
  </View>:<View testID="notifications-empty" style={{alignItems:'center',
   justifyContent:'center',minHeight:180,gap:10}}>
   <Bell size={32} color={colors.muted}/>
   <Text style={{fontSize:17,fontWeight:'500',color:colors.ink}}>All Caught Up</Text>
   <Text style={{fontSize:13,color:colors.muted}}>You have no notifications.</Text>
  </View>}
 </>);
 return <View pointerEvents="box-none" style={{position:'absolute',top:0,left:0,right:0,
  height:menuOpen?height:Math.max(insets.top,8)+MAIN_SCREEN_HEADER_HEIGHT,zIndex:30,elevation:30}}>
  <Animated.View testID="header-action-pill" pointerEvents={showNativeActionGlass?'box-none':'auto'}
   onLayout={event=>publishHeaderPillBounds(event.nativeEvent.layout.y,event.nativeEvent.layout.height)}
   style={[{position:'absolute',top:Math.max(insets.top,8)+centeredHeaderOffset(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT)-(Platform.OS==='ios'?6:0),
   right,width:showNativeActionGlass?209:glassWidth,height:HEADER_ACTION_PILL_HEIGHT,
    borderRadius:HEADER_ACTION_PILL_HEIGHT/2,
    overflow:'visible'}]}>
   {showNativeActionGlass?
    <NativeAdaptiveHeader
     items={allButtons.filter(button=>actions.includes(button.action)).map(button=>({
      id:button.action,label:button.label,Icon:button.Icon
     }))}
     menuItems={menuItems} onAction={id=>handle(id as HeaderAction)}/>:
    <>
     {/* Animate the shared capsule with ordinary motion, without faux glass bloom. */}
     <Animated.View testID="header-fallback-material" pointerEvents="none"
      accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
      style={{width:'100%',height:HEADER_ACTION_PILL_HEIGHT,transform:[{scale}]}}>
      <GlassSurface radius={HEADER_ACTION_PILL_HEIGHT/2} interactive testID="header-capsule-surface"
       style={{width:'100%',height:HEADER_ACTION_PILL_HEIGHT,borderRadius:HEADER_ACTION_PILL_HEIGHT/2}}>
       <View style={{width:'100%',height:HEADER_ACTION_PILL_HEIGHT,
        borderRadius:HEADER_ACTION_PILL_HEIGHT/2,overflow:'hidden'}}>
        <Animated.View pointerEvents="none" style={{position:'absolute',right:0,top:0,
         flexDirection:'row',gap:actions.length===1?0:HEADER_ACTION_GAP,
         paddingHorizontal:actions.length===1?0:HEADER_ACTION_GROUP_INSET,height:HEADER_ACTION_PILL_HEIGHT,
         width:pillWidth,opacity:actionOpacity,
         alignItems:'center',justifyContent:'center'}}>
         {buttons.map(renderHeaderGlyph)}
        </Animated.View>
       </View>
      </GlassSurface>
     </Animated.View>
     {/* Hitboxes stay stationary at 44pt through ordinary animation. */}
     <View testID="header-fallback-hit-targets" pointerEvents="box-none"
      style={{position:'absolute',left:0,right:0,top:0,
       height:HEADER_ACTION_PILL_HEIGHT,overflow:'hidden'}}>
      <View pointerEvents="box-none" style={{position:'absolute',right:0,top:0,
       flexDirection:'row',gap:actions.length===1?0:HEADER_ACTION_GAP,
       paddingHorizontal:actions.length===1?0:HEADER_ACTION_GROUP_INSET,height:HEADER_ACTION_PILL_HEIGHT,
       width:pillWidth,alignItems:'center',justifyContent:'center'}}>
       {buttons.map(renderButton)}
      </View>
     </View>
    </>}
  </Animated.View>
  {menuOpen&&menuItems.length?<View
   testID="header-context-menu" pointerEvents="box-none"
   style={{position:'absolute',top:0,left:0,right:0,height,zIndex:45}}>
   <Pressable onPress={()=>setMenuState({route:pathname,open:false})} accessibilityLabel="Dismiss page actions"
    style={{position:'absolute',top:0,left:0,right:0,bottom:0}}/>
   <GlassSurface radius={radii.floating} variant="popup" style={{position:'absolute',
    top:Math.max(insets.top,8)+MAIN_SCREEN_HEADER_HEIGHT-9,
    right,width:224,borderRadius:radii.floating}}>
    <View style={{paddingVertical:radii.floatingInset}}>
     <GroupedMenu>
      {menuItems.map((action,index)=><MatteAction grouped
       key={action.label} label={action.label} kind="row" surface="floating" feedback="darken"
       testID={'header-menu-'+action.label.toLowerCase().replace(/ /g,'-')}
       onPress={()=>{setMenuState({route:pathname,open:false});action.onPress();}}
       style={sharedMenuRowStyle(index,50)}>
       <View style={{width:20,alignItems:'center',justifyContent:'center'}}>
        {action.Icon?<action.Icon size={18} color={action.destructive?colors.danger:colors.ink}/>:null}
       </View>
       <Text numberOfLines={1} style={{flex:1,...textRoles.contextualLabel,
        color:action.destructive?colors.danger:colors.ink}}>{action.label}</Text>
      </MatteAction>)}
     </GroupedMenu>
    </View>
   </GlassSurface>
  </View>:null}
  {<FixedModal visible={notice==='notifications'} title="Notifications" rightAction="erase"
   contentHeightHint={notifications.length===0?180:
    notifications.reduce((sum,item)=>sum+(item.title.length>30?110:88),28)}
   onErase={()=>setNotifications([])} eraseDisabled={notifications.length===0}
   onClose={()=>setNotice(null)}
   onDismissComplete={cancel}
   testID="notifications-fixed-modal">
   {notificationContent}
  </FixedModal>}

 </View>;
});
export function ScreenHeader({route,title,actions=[],onEdit,onClose,shareText,subtitle,compact=false,progress,contextAction,menuActions}:{
 route:'/today'|'/insights'|'/library'|'/outlook';
 title:string;actions?:HeaderAction[];onEdit?:()=>void;onClose?:()=>void;shareText?:string;
 subtitle?:string;compact?:boolean;progress?:number;dateProgress?:number;
 contextAction?:{label:string;onPress:()=>void};menuActions?:HeaderMenuAction[];
}){
 const motion=useContext(NavContext),registerHeader=motion?.registerHeader;
 // Scroll changes title presentation every frame, not the header menu's
 // content. Keep current actions available without tearing down the SwiftUI
 // menu every time an inline callback/array is recreated by the screen.
 const latestHeader=useRef<HeaderConfig>({});
 useLayoutEffect(()=>{
  latestHeader.current={onEdit,onClose,onCompact:contextAction?.onPress,shareText,menuActions};
 });
 const registrationKey=headerRegistrationKey(shareText,menuActions);
 useLayoutEffect(()=>{
  if(!registerHeader)return;
  const snapshot=latestHeader.current;
  return registerHeader(route,{
   shareText:snapshot.shareText,
   onEdit:()=>latestHeader.current.onEdit?.(),
   onClose:()=>latestHeader.current.onClose?.(),
   onCompact:()=>latestHeader.current.onCompact?.(),
   menuActions:snapshot.menuActions?.map((action,index)=>({
    ...action,onPress:()=>latestHeader.current.menuActions?.[index]?.onPress()
   }))
  });
 },[registerHeader,route,registrationKey]);

 const motionState=headerTransition((progress??0)*170);
 const {titleShiftY,taglineOpacity,taglineShiftY}=headerTitlePresentation(motionState.title);
 // Keep reserved subtitle space stable; at rest show only the centered title.
 // Shrinking and tagline reveal use the existing shared scroll progress.
 return <View testID={Platform.OS==='ios'?'native-main-header':'main-screen-header'}
  pointerEvents="auto"
  style={{height:MAIN_SCREEN_HEADER_HEIGHT,flexDirection:'row',alignItems:'center',gap:spacing.sm,
    transform:Platform.OS==='ios'?[{translateY:-6}]:undefined}}>
  <View style={{flex:1,justifyContent:'center',gap:3,minWidth:0}}>
   <Text accessibilityRole="header" numberOfLines={1}
    style={{fontSize:progress!==undefined?25-4*motionState.title:compact?21:25,
     fontWeight:'600',letterSpacing:-.6,color:colors.ink,
     transform:[{translateY:subtitle?titleShiftY:0}]}}>{title}</Text>
   {subtitle&&<Text testID="compact-header-date" numberOfLines={1}
    accessibilityElementsHidden={taglineOpacity<.02}
    importantForAccessibility={taglineOpacity<.02?'no-hide-descendants':'auto'}
    style={{fontSize:12.5,lineHeight:18,color:colors.muted,
     opacity:taglineOpacity,transform:[{translateY:taglineShiftY}]}}>{subtitle}</Text>}
  </View>
  {actions.length>0&&<View pointerEvents="none" style={{width:headerPillWidth(actions.length),height:HEADER_ACTION_PILL_HEIGHT}}/>}
 </View>;
}
function DesktopSidebar({active}:{active:string}){
 const router=useRouter(),logging=useLogging();
 return <View style={{width:244,backgroundColor:colors.paper,paddingTop:35,paddingHorizontal:18,
  borderRightWidth:1,borderRightColor:'rgba(24,44,32,.07)',gap:28}}>
  <Logo/>
  <View style={{gap:5}}>
   {nav.filter(item=>item.route!=='/log').map(item=><MatteAction key={item.route}
    label={item.route==='/today'?'Logs':item.label} kind="selection" feedback="darken"
    accessibilityState={{selected:active===item.route}} onPress={()=>router.replace(item.route)}
    style={{minHeight:50,borderRadius:15,flexDirection:'row',alignItems:'center',paddingHorizontal:13,gap:12}}>
    <item.Icon size={20} strokeWidth={2} color={colors.ink}/>
    <Text style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{item.route==='/today'?'Logs':item.label}</Text>
   </MatteAction>)}
  </View>
  <MatteAction label="Log food" kind="accent" feedback="darken" onPress={()=>logging.open()}
   style={{minHeight:49,borderRadius:16,flexDirection:'row',
    alignItems:'center',justifyContent:'center',gap:9}}>
   <Plus size={19} color="#FFFFFF"/>
   <Text style={{fontSize:15,fontWeight:'600',color:'#FFFFFF'}}>Log Food</Text>
  </MatteAction>
  <View style={{flex:1}}/>
  <Text style={{color:colors.muted,fontSize:12,marginBottom:20}}>fitmacros · Coach workspace preview</Text>
 </View>;
}
export function Shell({active,children,stickyHeader,scrollContent=true}:{active:string;children:React.ReactNode;stickyHeader?:React.ReactNode|((progress:number,dateProgress:number)=>React.ReactNode);scrollContent?:boolean}){
 const {width}=useWindowDimensions(),insets=useSafeAreaInsets(),{storageError}=useDemo();
 const focused=active==='/food-log'||active==='/manual'||active==='/metric';
 const wide=isDesktopExperience(Platform.OS,width);
 const [scrollY,setScrollY]=useState(0);
 const motion=useContext(NavContext);
 const headerBottom=Math.max(insets.top,8)+MAIN_SCREEN_HEADER_HEIGHT;
 // The scrolling content starts below the COMPLETE header on every platform.
 const contentTop=stickyHeader?headerBottom+16:wide?34:Math.max(8,insets.top);
 // Blur covers the safe-area, title, subtitle and action pill together.
 // The final 28pt is a soft fade into the content, not a second header row.
 const fadeBottom=headerBottom+28;
 // No blur at rest. Gradually diffuse only when scrolling content reaches the header.
 const blurStrength=scrollBlurStrength(scrollY,0,28);
 const dateProgress=calendarDateProgress(scrollY,contentTop,72,fadeBottom);
 return <View style={{flex:1,backgroundColor:colors.canvas,flexDirection:wide?'row':'column'}}>
  {wide&&<DesktopSidebar active={active}/>}
  <View style={{flex:1}}>
  {scrollContent?<ScrollView testID="screen-scroll" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
   style={{flex:1}}
   scrollEventThrottle={16} onScroll={e=>{
     if(!stickyHeader)return;
     const y=e.nativeEvent.contentOffset.y;
     // Native header state saturates before 240pt; stop long-scroll page re-renders.
     // Scroll readability saturates near the header. Beyond that point a
     // long list must not re-render an entire page on every finger movement.
     // Use fine 2pt steps during the reveal and 4pt elsewhere.
     const step=y<32?2:4;
     const next=Math.min(240,Math.max(0,Math.round(y/step)*step));
     setScrollY(previous=>previous===next?previous:next);
     if(Platform.OS==='ios')motion?.setHeaderScroll(active,next/170);
    }}
   contentContainerStyle={{paddingHorizontal:wide?30:spacing.screen,
    paddingTop:contentTop,
    paddingBottom:focused?spacing.xxl:wide?44:Math.max(insets.bottom,8)+(Platform.OS==='ios'?180:126),flexGrow:1,alignSelf:'center',width:'100%',maxWidth:wide?1160:900}}>
   {storageError&&<View style={{padding:12,backgroundColor:colors.paper,borderRadius:12,marginBottom:12}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
   </View>}
   <ShellScrollContext.Provider value={Math.max(0,Math.min(1,scrollY/170))}>{children}</ShellScrollContext.Provider>
  </ScrollView>:<View testID="screen-native-list-container" style={{
   flex:1,paddingTop:contentTop,paddingBottom:Math.max(insets.bottom,8),
   alignSelf:'center',width:'100%',maxWidth:wide?1160:900}}>
   {storageError&&<View style={{padding:12,marginHorizontal:spacing.screen,
    backgroundColor:colors.paper,borderRadius:12,marginBottom:12}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
   </View>}
   <ShellScrollContext.Provider value={0}>{children}</ShellScrollContext.Provider>
  </View>}
  {stickyHeader&&<View style={{position:'absolute',top:0,left:0,right:0,zIndex:12,
   paddingTop:Math.max(insets.top,8),
   paddingHorizontal:wide?30:spacing.screen}}
   pointerEvents="box-none">
   <EdgeBlur edge="top" height={fadeBottom} strength={blurStrength}/>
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
