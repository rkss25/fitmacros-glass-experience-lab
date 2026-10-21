import React,{createContext,useCallback,useContext,useEffect,useRef,useState} from 'react';
import {usePathname,useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Animated,Easing,Modal,Platform,Pressable,ScrollView,Share,Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {BarChart3,Bell,BookOpen,ChevronRight,FileSliders,NotebookPen,Plus,Settings,Share2,X,Pencil} from 'lucide-react-native';
import {colors,spacing} from './tokens';
import {isDesktopExperience} from './platformLayout';
import {GlassView,isGlassEffectAPIAvailable} from 'expo-glass-effect';
import {useDemo} from '../data/demo';
import {useLogging} from './LoggingModal';
import {headerTransition,calendarDateProgress} from './headerTransition';
import {usePressPop} from './usePressPop';
import {EdgeBlur} from './HeaderChrome';

const nav=[
 {route:'/today' as const,label:'Logs',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
 {route:'/simulator' as const,label:'Simulator',Icon:FileSliders},
];
const glass:ViewStyle={backgroundColor:Platform.OS==='web'?'rgba(255,255,255,0.64)':'rgba(255,255,255,0.88)',
 ...(Platform.OS==='web'?({backdropFilter:'blur(24px) saturate(175%)',
 WebkitBackdropFilter:'blur(24px) saturate(175%)',
 boxShadow:'inset 0 1px 0 rgba(255,255,255,.82)'} as unknown as ViewStyle):{})};
export function GlassSurface({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 if(Platform.OS==='ios'&&isGlassEffectAPIAvailable())return <GlassView glassEffectStyle="regular" tintColor="#FFFFFF" style={style}>{children}</GlassView>;
 return <View style={[glass,style]}>{children}</View>;
}
type HeaderConfig={onEdit?:()=>void;onClose?:()=>void;shareText?:string};
type NavMotion={position:Animated.Value;move:(slot:number)=>void;
 registerHeader:(route:string,config:HeaderConfig)=>(()=>void);
 getHeader:(route:string)=>HeaderConfig|undefined};
const ShellScrollContext=createContext(0);
export const useShellScrollProgress=()=>useContext(ShellScrollContext);
const NavContext=createContext<NavMotion|null>(null);
export function NavMotionProvider({children}:{children:React.ReactNode}){
 const [position]=useState(()=>new Animated.Value(0));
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
  Animated.timing(position,{toValue:slot,duration:285,
   easing:Easing.inOut(Easing.cubic),useNativeDriver:true}).start();
 },[position]);
 return <NavContext.Provider value={{position,move,registerHeader,getHeader}}>
  <View style={{flex:1}}>{children}<PersistentHeaderActions getHeader={getHeader}/><PersistentBottomNav/></View>
 </NavContext.Provider>;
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
 const [measured,setMeasured]=useState(0);
 const {scale:plusScale,trigger:animatePlus}=usePressPop();
 const selected=nav.findIndex(n=>n.route===active);
 useEffect(()=>{if(selected>=0)motionMove(selected);},[selected,motionMove]);
 const mainWidth=Math.min(480,Math.max(210,width-92));
 const itemWidth=((measured||mainWidth)-6)/4;
 const translateX=position.interpolate({inputRange:[0,3],outputRange:[0,itemWidth*3],extrapolate:'clamp'});
 return <View pointerEvents="box-none" style={{position:'absolute',bottom:Math.max(insets.bottom,8)+8,
  left:12,right:12,alignItems:'center',zIndex:15}}>
  <View style={{width:'100%',maxWidth:560,flexDirection:'row',alignItems:'center',gap:9}}>
   <GlassSurface style={{flex:1,height:65,borderRadius:35,overflow:'hidden'}}>
    <View testID="floating-bottom-nav" onLayout={e=>setMeasured(e.nativeEvent.layout.width)} style={{flex:1}}>
    <Animated.View testID="bottom-active-indicator" pointerEvents="none" style={{position:'absolute',left:3,top:4,width:itemWidth,
     height:57,borderRadius:29,transform:[{translateX}]}}>
     <GlassSurface style={{flex:1,borderRadius:29,overflow:'hidden',
      borderWidth:1,borderColor:'rgba(255,255,255,.62)',
      backgroundColor:'rgba(222,226,232,.67)'}}>
      <View style={{flex:1}}/>
     </GlassSurface>
    </Animated.View>
    <View style={{flex:1,flexDirection:'row',alignItems:'center',paddingHorizontal:3}}>
     {nav.map((item,index)=><Pressable key={item.route} accessibilityRole="button"
      accessibilityLabel={item.route==='/today'?'Food Log':item.label}
      accessibilityState={{selected:active===item.route}} aria-current={active===item.route?'page':undefined}
      onPress={()=>{motionMove(index);router.replace(item.route);}}
      style={{flex:1,height:62,justifyContent:'center',alignItems:'center',gap:1}}>
      <item.Icon size={24} strokeWidth={2.55} color={active===item.route?colors.accent:colors.ink}/>
      <Text numberOfLines={1} style={{fontSize:11.4,fontWeight:active===item.route?'600':'500',
       color:active===item.route?colors.accent:colors.ink}}>{item.label}</Text>
     </Pressable>)}
    </View>
    </View>
   </GlassSurface>
   <Pressable testID="today-log-food" accessibilityRole="button" accessibilityLabel="Log food"
    onPress={()=>setTimeout(()=>logging.open(),140)} onPressIn={animatePlus}
    style={{width:62,height:62,borderRadius:32}}>
    <Animated.View style={{width:62,height:62,borderRadius:32,alignItems:'center',justifyContent:'center',
     backgroundColor:colors.accent,transform:[{scale:plusScale}]}}>
     <Plus size={30} strokeWidth={2.6} color="#FFFFFF"/>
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
type HeaderAction='share'|'notifications'|'settings'|'edit'|'close';
// The action pill stays mounted in NavMotionProvider while the screen routes change.
const routeActions:Record<string,HeaderAction[]>={
 '/today':['share','notifications','settings'],
 '/insights':['share','edit','settings'],
 '/library':['settings'],
 '/simulator':['settings']
};
const PILL_WIDTH=146,SMALL_PILL_WIDTH=52;
function PersistentHeaderActions({getHeader}:{getHeader:(route:string)=>HeaderConfig|undefined}){
 const pathname=usePathname(),router=useRouter(),insets=useSafeAreaInsets();
 const {width}=useWindowDimensions(),wide=isDesktopExperience(Platform.OS,width);
 const actions=routeActions[pathname]??[];
 const [pillWidth]=useState(()=>new Animated.Value(actions.length===1?SMALL_PILL_WIDTH:PILL_WIDTH));
 const [middleBlend]=useState(()=>new Animated.Value(pathname==='/insights'?1:0));
 const {scale,trigger}=usePressPop();
 const [notice,setNotice]=useState<'notifications'|'share'|null>(null);
 useEffect(()=>{
  if(!actions.length)return;
  Animated.spring(pillWidth,{toValue:actions.length===1?SMALL_PILL_WIDTH:PILL_WIDTH,
   useNativeDriver:false,friction:11,tension:105}).start();
 },[actions.length,pillWidth]);
 useEffect(()=>{
  Animated.timing(middleBlend,{toValue:pathname==='/insights'?1:0,
   duration:165,useNativeDriver:true}).start();
 },[pathname,middleBlend]);
 if(!actions.length)return null;
 const handle=(action:HeaderAction)=>{
  const header=getHeader(pathname);
  if(action==='settings')router.push('/settings');
  if(action==='edit')header?.onEdit?.();
  if(action==='close')header?.onClose?.();
  if(action==='notifications')setNotice('notifications');
  if(action==='share'){
   const message=header?.shareText??'https://fitmacros-glass-experience-lab.vercel.app';
   const share=async()=>{
    try{
     if(Platform.OS!=='web'){await Share.share({message});return;}
     if(typeof navigator!=='undefined'&&navigator.share){await navigator.share({title:'fitmacros',text:message});return;}
     if(typeof navigator!=='undefined'&&navigator.clipboard){await navigator.clipboard.writeText(message);setNotice('share');return;}
     setNotice('share');
    }catch{setNotice('share');}
   };
   void share();
  }
 };
 const short=actions.length===1;
 const right=wide?Math.max(30,(width-244-1160)/2+30):spacing.screen;
 const buttonStyle={width:44,height:44,borderRadius:22,justifyContent:'center' as const,alignItems:'center' as const};
 return <View pointerEvents="box-none" style={{position:'absolute',top:0,left:0,right:0,
  height:Math.max(insets.top,8)+70,zIndex:30,elevation:30}}>
  <Animated.View testID="header-action-pill" style={{position:'absolute',top:Math.max(insets.top,8)+5,
   right,width:pillWidth,height:52,borderRadius:30,overflow:'hidden',
   transform:[{scale}]}}>
   <GlassSurface style={{position:'absolute',right:0,top:0,width:PILL_WIDTH,height:52,
    borderRadius:30,overflow:'hidden'}}>
    <View style={{flexDirection:'row',gap:3,padding:4,height:52}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Share" disabled={short}
      onPressIn={trigger} onPress={()=>handle('share')}
      style={buttonStyle}><Share2 color={colors.ink} size={21} strokeWidth={2.35}/></Pressable>
     <View style={{width:44,height:44}}>
      <Animated.View pointerEvents={pathname==='/insights'?'none':'auto'}
       style={{position:'absolute',top:0,left:0,opacity:middleBlend.interpolate({inputRange:[0,1],outputRange:[1,0]})}}>
       <Pressable accessibilityRole="button" accessibilityLabel="Notifications"
        disabled={short||pathname==='/insights'} onPressIn={trigger}
        onPress={()=>handle('notifications')} style={buttonStyle}>
        <Bell size={21} strokeWidth={2.35} color={colors.ink}/>
       </Pressable>
      </Animated.View>
      <Animated.View pointerEvents={pathname==='/insights'?'auto':'none'}
       style={{position:'absolute',top:0,left:0,opacity:middleBlend}}>
       <Pressable accessibilityRole="button" accessibilityLabel="Edit widgets"
        disabled={short||pathname!=='/insights'} onPressIn={trigger}
        onPress={()=>handle('edit')} style={buttonStyle}>
        <Pencil size={21} strokeWidth={2.35} color={colors.ink}/>
       </Pressable>
      </Animated.View>
     </View>
     <Pressable accessibilityRole="button" accessibilityLabel="Settings" onPressIn={trigger}
      onPress={()=>handle('settings')} style={buttonStyle}>
      <Settings color={colors.ink} size={21} strokeWidth={2.35}/>
     </Pressable>
    </View>
   </GlassSurface>
  </Animated.View>
  <Modal transparent visible={notice!==null} animationType="fade" onRequestClose={()=>setNotice(null)}>
   <View style={{flex:1,backgroundColor:'rgba(0,0,0,.3)',justifyContent:'center',padding:22}}>
    <View style={{backgroundColor:'#FFFFFF',borderRadius:25,padding:22,gap:12,maxWidth:440,
     alignSelf:'center',width:'100%'}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <Text style={{fontSize:19,fontWeight:'600',color:colors.ink}}>
       {notice==='notifications'?'Notifications':'Share fitmacros'}
      </Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Close dialog"
       onPress={()=>setNotice(null)}
       style={{width:44,height:44,borderRadius:22,backgroundColor:'#F3F5F3',
        alignItems:'center',justifyContent:'center'}}>
       <X size={20} color={colors.ink}/>
      </Pressable>
     </View>
     <Text style={{fontSize:14,lineHeight:21,color:colors.muted}}>
      {notice==='notifications'?'No notifications for this demo account yet.':
       'Shared text copied when available; use your device share options if copying is unavailable.'}
     </Text>
    </View>
   </View>
  </Modal>
 </View>;
}
export function ScreenHeader({route,title,actions=[],onEdit,onClose,shareText,subtitle,compact=false,progress,dateProgress}:{
 route:'/today'|'/insights'|'/library'|'/simulator';
 title:string;actions?:HeaderAction[];onEdit?:()=>void;onClose?:()=>void;shareText?:string;
 subtitle?:string;compact?:boolean;progress?:number;dateProgress?:number;
}){
 const motion=useContext(NavContext),registerHeader=motion?.registerHeader;
 useEffect(()=>{
  if(!registerHeader)return;
  return registerHeader(route,{onEdit,onClose,shareText});
 },[registerHeader,route,onEdit,onClose,shareText]);
 const motionState=headerTransition((progress??0)*170);
 const compactVisibility=progress===undefined?1:(dateProgress??motionState.dateOpacity);
 return <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',
  gap:spacing.sm,minHeight:62}}>
  <View style={{flex:1,height:62,justifyContent:'center'}}>
   <Animated.Text numberOfLines={1} style={{fontSize:progress!==undefined?26-6*motionState.title:compact?20:26,
    fontWeight:'600',letterSpacing:-.7,color:colors.ink,
    transform:[{translateY:progress!==undefined?-8*motionState.title:0}]}}>{title}</Animated.Text>
   {subtitle&&compactVisibility>0&&<Animated.Text
    testID="compact-header-date" numberOfLines={1} style={{position:'absolute',top:39,left:0,right:0,
     fontSize:12,lineHeight:17,color:colors.ink,
     opacity:compactVisibility,
     transform:[{translateY:(1-compactVisibility)*3}]}}>
    {subtitle}
   </Animated.Text>}
  </View>
  {actions.length>0&&<View pointerEvents="none" style={{width:PILL_WIDTH,height:52}}/>}
 </View>;
}
function DesktopSidebar({active}:{active:string}){
 const router=useRouter(),logging=useLogging();
 return <View style={{width:244,backgroundColor:'#FFFFFF',paddingTop:35,paddingHorizontal:18,
  borderRightWidth:1,borderRightColor:'rgba(24,44,32,.07)',gap:28}}>
  <Logo/>
  <View style={{gap:5}}>
   {nav.map(item=><Pressable key={item.route} accessibilityRole="button"
    accessibilityState={{selected:active===item.route}} onPress={()=>router.replace(item.route)}
    style={{minHeight:50,borderRadius:15,flexDirection:'row',alignItems:'center',paddingHorizontal:13,gap:12,
     backgroundColor:active===item.route?'#E4F5E9':'transparent'}}>
    <item.Icon size={20} strokeWidth={2} color={active===item.route?colors.accent:colors.ink}/>
    <Text style={{fontSize:15,fontWeight:active===item.route?'600':'500',
     color:active===item.route?colors.accent:colors.ink}}>{item.route==='/today'?'Food Logs':item.label}</Text>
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
 const wide=isDesktopExperience(Platform.OS,width),logging=useLogging();
 const [scrollY,setScrollY]=useState(0);
 const contentTop=stickyHeader?Math.max(78,insets.top+67):wide?34:Math.max(8,insets.top);
 const fadeBottom=Math.max(insets.top,8)+57;
 const dateProgress=calendarDateProgress(scrollY,contentTop,72,fadeBottom);
 return <View style={{flex:1,backgroundColor:colors.canvas,flexDirection:wide?'row':'column'}}>
  {wide&&<DesktopSidebar active={active}/>}
  <View style={{flex:1}}>
  <ScrollView testID="screen-scroll" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
   style={{flex:1}}
   scrollEventThrottle={16} onScroll={e=>{if(stickyHeader)setScrollY(e.nativeEvent.contentOffset.y);}}
   contentContainerStyle={{paddingHorizontal:wide?30:spacing.screen,
    paddingTop:contentTop,
    paddingBottom:focused?spacing.xxl:wide?44:Math.max(insets.bottom,8)+126,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:wide?1160:900}}>
   {storageError&&<View style={{padding:12,backgroundColor:'#FFF0E9',borderRadius:12,marginBottom:12}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
   </View>}
   <ShellScrollContext.Provider value={Math.max(0,Math.min(1,scrollY/170))}>{children}</ShellScrollContext.Provider>
  </ScrollView>
  {stickyHeader&&<View style={{position:'absolute',top:0,left:0,right:0,zIndex:12,
   paddingTop:Math.max(insets.top,8),paddingBottom:3,paddingHorizontal:wide?30:spacing.screen}}
   pointerEvents="box-none">
   <EdgeBlur edge="top" height={fadeBottom}/>
   <View style={{width:'100%',maxWidth:wide?1160:900,alignSelf:'center'}}>{typeof stickyHeader==='function'?stickyHeader(Math.max(0,Math.min(1,scrollY/170)),dateProgress):stickyHeader}</View>
  </View>}
  {!wide&&!focused&&!logging.isOpen&&<EdgeBlur edge="bottom" height={Math.max(insets.bottom,8)+118}/>}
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
