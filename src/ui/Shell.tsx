import React,{createContext,memo,useCallback,useContext,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {usePathname,useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Animated,Easing,Platform,Pressable,ScrollView,Share,Text,View,useWindowDimensions,type ScrollViewProps} from 'react-native';
import {ChevronRight,Ellipsis,Pen,Settings,Settings2,SquarePen,Share as ShareIcon,type LucideIcon} from 'lucide-react-native';
import {colors,spacing,radii,textRoles} from './tokens';
import {isDesktopExperience} from './platformLayout';
import {GlassSurface} from './GlassSurface';
import {GroupedMenu,sharedMenuRowStyle} from './ContextualMenu';
import {useDemo} from '../data/demo';
import {dateKey} from '../domain/logic';
import {createDiaryNavigation,type DiaryNavigation,type MainRoute} from './diaryNavigation';
import {headerTransition,calendarDateProgress} from './headerTransition';
import {headerRegistrationKey} from './headerRegistration';
import type {NativeMenuAssetName} from './nativeMenuGlyphAssets';
import {usePressPop} from './usePressPop';
import {motion} from './interactionMotion';
import {useAppearance} from './appearance';
import {EdgeBlur} from './HeaderChrome';
import {scrollBlurStrength,scrollHeaderGeometry,MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT,HEADER_ACTION_SIZE,HEADER_ACTION_GAP,HEADER_ACTION_GROUP_INSET,headerPillWidth,centeredHeaderOffset,headerTitlePresentation,publishHeaderPillBounds,clearHeaderPillBounds} from './headerMaterialMath';
import {HeaderActionGlyph} from './HeaderActionGlyph';
import {MatteAction} from './MatteAction';
import {useDurableAction} from './useDurableAction';
import {NativeAdaptiveHeader} from './NativeAdaptiveHeader';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
export {GlassSurface} from './GlassSurface';

export type HeaderMenuAction={label:string;onPress:()=>void;destructive?:boolean;Icon?:LucideIcon;
 nativeAssetName?:NativeMenuAssetName;
 systemImage?:'calendar'|'trash'|'doc.on.doc'|'carrot'|'frying.pan'|'fork.knife'|'plus'};
type HeaderConfig={onEdit?:()=>void;onClose?:()=>void;onCompact?:()=>void;shareText?:string;menuActions?:HeaderMenuAction[];actions?:HeaderAction[]};
type NavMotion={position:Animated.Value;move:(slot:number)=>void;moving:boolean;
 headerScroll:{route:string;progress:number};setHeaderScroll:(route:string,progress:number)=>void;
 registerHeader:(route:string,config:HeaderConfig)=>(()=>void);
 getHeader:(route:string)=>HeaderConfig|undefined;
 lastMainRoute:React.MutableRefObject<MainRoute>;diary:DiaryNavigation};
const ShellScrollContext=createContext(0);
export const useShellScrollProgress=()=>useContext(ShellScrollContext);
/** Native SwiftUI List and RN ScrollView feed the SAME main-header
 * progress/blur owner; no independent Library top-edge effect or overlay.
 */
const ShellNativeScrollContext=createContext<((offsetY:number)=>void)|null>(null);
export const useShellNativeScroll=()=>useContext(ShellNativeScrollContext);
/** A scrollable page's initial content inset must be INSIDE its scroller,
 * never padding around its viewport. Otherwise the screen develops an opaque
 * rectangular clipping edge at the bottom of the floating header.
 */
const ShellContentInsetContext=createContext(0);
export const useShellContentInset=()=>useContext(ShellContentInsetContext);
/** Nested full-screen task scrollers report to the same header as Logs,
 * Insights and the SwiftUI Library List. Horizontal row scrollers are
 * intentionally left alone.
 */
export function ShellContentScrollView({onScroll,scrollEventThrottle=16,contentContainerStyle,...props}:ScrollViewProps){
 const updateHeader=useShellNativeScroll();
 const inset=useShellContentInset();
 return <ScrollView {...props}
  contentContainerStyle={[inset?{paddingTop:inset}:null,contentContainerStyle]}
  scrollEventThrottle={scrollEventThrottle}
  onScroll={event=>{
   updateHeader?.(event.nativeEvent.contentOffset.y);
   onScroll?.(event);
  }}/>;
}
const NavContext=createContext<NavMotion|null>(null);
type MoreNavigation={openMore:()=>void;returnToMore:()=>void;};
const MoreNavContext=createContext<MoreNavigation|null>(null);
export function useMoreNavigation(){const context=useContext(MoreNavContext);if(!context)throw new Error('More navigation not available');return context;}
export function useLastMainRoute(){return useContext(NavContext)?.lastMainRoute.current??'/today';}
export function useDiaryNavigation(){const nav=useContext(NavContext);if(!nav)throw Error('NavMotionProvider missing');return nav.diary;}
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
 const lastMainRoute=useRef<MainRoute>('/today');
 const [diary]=useState(()=>createDiaryNavigation(dateKey()));
 useLayoutEffect(()=>{if(pathname==='/'||pathname==='/onboarding')diary.reset(dateKey());},[diary,pathname]);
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
 return <MoreNavContext.Provider value={{openMore,returnToMore}}><NavContext.Provider value={{position,move,moving,registerHeader,getHeader,headerScroll,setHeaderScroll,lastMainRoute,diary}}>
  <View style={{flex:1}}>{children}<PersistentHeaderActions getHeader={getHeader} subscribeHeader={subscribeHeader} registerDismissRecovery={registerHeaderRecovery}/>
  </View>
 </NavContext.Provider></MoreNavContext.Provider>;
}
export function Logo({small=false}:{small?:boolean}){
 return <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
  <View style={{width:28,height:28,borderRadius:14,backgroundColor:colors.accent,
   alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'600',fontSize:18}}>f</Text></View>
  {!small&&<Text style={{fontSize:19,fontWeight:'600',letterSpacing:-.7,color:colors.ink}}>fitmacros</Text>}
 </View>;
}
type HeaderAction='share'|'settings'|'more'|'edit'|'configure'|'create'|'close';
// The action pill stays mounted in NavMotionProvider while screen routes change.
const routeActions:Record<string,HeaderAction[]>={
 '/today':['share','settings','more'],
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
 const [,refreshHeaderActions]=useState(0);
 // Header registration notifies this host; read its current action every render.
 const actions=getHeader(pathname)?.actions??routeActions[pathname]??[];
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
 if(!actions.length)return null;
 const handle=(action:HeaderAction)=>{
  const header=getHeader(pathname);
  if(action==='more'||action==='create')setMenuState(current=>({route:pathname,open:current.route===pathname?!current.open:true}));
  if(action==='settings')router.push('/settings-hub');
  if(action==='edit'||action==='configure')header?.onCompact?.();
  if(action==='close')header?.onClose?.();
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
     persistentGroupItems={allButtons.filter(button=>button.action==='share'||button.action==='settings').map(button=>({
      id:button.action,label:button.label,Icon:button.Icon
     }))}
     menuItems={menuItems} onAction={id=>{if(latestHeaderPath.current===pathname&&actions.includes(id as HeaderAction))handle(id as HeaderAction);}}/>:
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


 </View>;
});
export function ScreenHeader({route,title,actions=[],onEdit,onClose,shareText,subtitle,compact=false,progress,contextAction,menuActions}:{
 route:'/today'|'/insights'|'/outlook'|'/library';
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
  latestHeader.current={onEdit,onClose,onCompact:contextAction?.onPress,shareText,menuActions,actions};
 });
 const registrationKey=headerRegistrationKey(shareText,menuActions)+'|'+actions.join(',');
 useLayoutEffect(()=>{
  if(!registerHeader)return;
  const snapshot=latestHeader.current;
  return registerHeader(route,{
   actions:snapshot.actions,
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
export function Shell({active,children,stickyHeader,scrollContent=true,fullScreenTask=false,nativeScrollUnderHeader=false,headerRowHeight=MAIN_SCREEN_HEADER_HEIGHT,nativeDockOwnsBottomInset=false}:{
 active:string;children:React.ReactNode;
 stickyHeader?:React.ReactNode|((progress:number,dateProgress:number)=>React.ReactNode);
 scrollContent?:boolean;fullScreenTask?:boolean;
 /** The sticky header's actual row height, not an assumed main-screen height. */
 headerRowHeight?:number;
 /** Native floating dock owns its bottom clearance, not the clipping Shell. */
 nativeDockOwnsBottomInset?:boolean;
 /** Only for screens whose native List scrolls the COMPLETE content body.
  * Secondary pages with separate fixed search fields retain their existing
  * viewport until those fields become part of the same scroll owner.
  */
 nativeScrollUnderHeader?:boolean;
}){
 const insets=useSafeAreaInsets(),{storageError,retryStorageWrite}=useDemo();
 const storageAction=useDurableAction();
 const retryStorage=()=>{void storageAction.run(retryStorageWrite).catch(()=>{});};
 const storageNotice=storageError?<>
  <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError} Retry a failed confirmed action in its editor.</Text>
  <MatteAction kind="text" label="Retry pending changes" immediate disabled={storageAction.pending} onPress={retryStorage} style={{minHeight:44,justifyContent:'center'}}>
   <Text style={{fontSize:13,color:colors.accent}}>Retry pending changes</Text>
  </MatteAction>
 </>:null;
 const focused=active==='/food-log'||active==='/manual'||active==='/metric';
 const [scrollY,setScrollY]=useState(0);
 const motion=useContext(NavContext);
 const hasHeader=Boolean(stickyHeader),setNativeHeaderScroll=motion?.setHeaderScroll;
 const updateHeaderScroll=useCallback((offsetY:number)=>{
  if(!hasHeader||!Number.isFinite(offsetY))return;
  const y=Math.max(0,offsetY);
  const step=y<32?2:4;
  const next=Math.min(240,Math.round(y/step)*step);
  setScrollY(previous=>previous===next?previous:next);
  if(Platform.OS==='ios')setNativeHeaderScroll?.(active,next/170);
 },[hasHeader,active,setNativeHeaderScroll]);
 const headerBottom=Math.max(insets.top,8)+headerRowHeight;
 // Logs/Insights keep their approved ordinary ScrollView content inset.
 // A native List or full-screen task instead fills the entire viewport:
 // its FIRST scrollable section owns the header clearance, so content
 // scrolls beneath the fade rather than clipping against a padded parent.
 const scrollChrome=scrollHeaderGeometry(headerBottom,spacing.base);
 const contentTop=stickyHeader?(scrollContent?scrollChrome.contentStart:headerBottom):Math.max(8,insets.top);
 // Do not place a solid padded View between the header and the scrolling
 // content: the List/ScrollView must pass UNDER the shared fading header.
 const scrollingUnderHeader=!scrollContent&&(fullScreenTask||nativeScrollUnderHeader);
 const nativeContentInset=scrollingUnderHeader?scrollChrome.contentStart:0;
 // Blur covers the safe-area, title, subtitle and action pill together.
 // The final 28pt is a soft fade into the content, not a second header row.
 const fadeBottom=scrollChrome.fadeBottom;
 // No blur at rest. Gradually diffuse only when scrolling content reaches the header.
 const blurStrength=scrollBlurStrength(scrollY,0,28);
 const dateProgress=calendarDateProgress(scrollY,contentTop,72,fadeBottom);
 return <View style={{flex:1,backgroundColor:colors.canvas,flexDirection:'column'}}>
  <View style={{flex:1}}>
  {scrollContent?<ScrollView testID="screen-scroll" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
   style={{flex:1}}
   scrollEventThrottle={16} onScroll={e=>updateHeaderScroll(e.nativeEvent.contentOffset.y)}
   contentContainerStyle={{paddingHorizontal:spacing.screen,
    paddingTop:contentTop,
    paddingBottom:focused?spacing.xxl:Math.max(insets.bottom,8)+180,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:900}}>
   {storageError&&<View style={{padding:12,backgroundColor:colors.paper,borderRadius:12,marginBottom:12}}>
    {storageNotice}
   </View>}
   <ShellScrollContext.Provider value={Math.max(0,Math.min(1,scrollY/170))}>{children}</ShellScrollContext.Provider>
  </ScrollView>:<View testID="screen-native-list-container" style={{
   // LoggingModal owns spacing.screen. Add only the remaining safe-area
   // clearance, not a second full inset or a change to ordinary screens.
   flex:1,paddingTop:scrollingUnderHeader?0:contentTop,
   // Full-screen Log Food must scroll THROUGH the bottom of the scene.
   // A padding-bottom on this VIEW clips its scroll viewport at a hard
   // horizontal line. The transparent dock, not the viewport, owns safe
   // bottom clearance through BottomTaskDockTransition.
   paddingBottom:nativeDockOwnsBottomInset?0:fullScreenTask?0:Math.max(insets.bottom,8),
   alignSelf:'center',width:'100%',maxWidth:900}}>
   {storageError&&<View style={{padding:12,marginHorizontal:spacing.screen,
    backgroundColor:colors.paper,borderRadius:12,marginBottom:12}}>
    {storageNotice}
   </View>}
   <ShellNativeScrollContext.Provider value={hasHeader?updateHeaderScroll:null}>
    <ShellContentInsetContext.Provider value={nativeContentInset}>
     <ShellScrollContext.Provider value={Math.max(0,Math.min(1,scrollY/170))}>{children}</ShellScrollContext.Provider>
    </ShellContentInsetContext.Provider>
   </ShellNativeScrollContext.Provider>
  </View>}
  {stickyHeader&&<View style={{position:'absolute',top:0,left:0,right:0,zIndex:12,
   paddingTop:Math.max(insets.top,8),
   paddingHorizontal:spacing.screen}}
   pointerEvents="box-none">
   <EdgeBlur edge="top" height={fadeBottom} strength={blurStrength}/>
   <View style={{width:'100%',maxWidth:900,alignSelf:'center'}}>{typeof stickyHeader==='function'?stickyHeader(Math.max(0,Math.min(1,scrollY/170)),dateProgress):stickyHeader}</View>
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
