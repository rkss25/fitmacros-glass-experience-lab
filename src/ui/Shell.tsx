import React,{createContext,useCallback,useContext,useEffect,useState} from 'react';
import {useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Animated,Modal,Platform,Pressable,ScrollView,Share,Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {BarChart3,Bell,BookOpen,ChevronRight,FileSliders,NotebookPen,Plus,Settings,Share2,X,Pencil} from 'lucide-react-native';
import {colors} from './tokens';
import {GlassView,isGlassEffectAPIAvailable} from 'expo-glass-effect';
import {useDemo} from '../data/demo';
import {useLogging} from './LoggingModal';

const nav=[
 {route:'/today' as const,label:'Logs',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
 {route:'/simulator' as const,label:'Simulator',Icon:FileSliders},
];
const glass:ViewStyle={backgroundColor:Platform.OS==='web'?'rgba(255,255,255,0.87)':'rgba(255,255,255,0.94)',
 ...(Platform.OS==='web'?({backdropFilter:'blur(23px) saturate(180%)',
 WebkitBackdropFilter:'blur(23px) saturate(180%)'} as unknown as ViewStyle):{})};
export function GlassSurface({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 if(Platform.OS==='ios'&&isGlassEffectAPIAvailable())return <GlassView glassEffectStyle="regular" tintColor="#FFFFFF" style={style}>{children}</GlassView>;
 return <View style={[glass,style]}>{children}</View>;
}
type NavMotion={position:Animated.Value;move:(slot:number)=>void};
const NavContext=createContext<NavMotion|null>(null);
export function NavMotionProvider({children}:{children:React.ReactNode}){
 const [position]=useState(()=>new Animated.Value(0));
 const move=useCallback((slot:number)=>{Animated.timing(position,{toValue:slot,duration:230,useNativeDriver:true}).start();},[position]);
 return <NavContext.Provider value={{position,move}}>{children}</NavContext.Provider>;
}
function NavBar({active}:{active:string}){
 const router=useRouter(),{width}=useWindowDimensions(),insets=useSafeAreaInsets(),logging=useLogging();
 const motion=useContext(NavContext),[fallback]=useState(()=>new Animated.Value(0));
 const move=useCallback((slot:number)=>fallback.setValue(slot),[fallback]);
 const position=motion?.position??fallback,motionMove=motion?.move??move;
 const [measured,setMeasured]=useState(0);
 const selected=nav.findIndex(n=>n.route===active);
 useEffect(()=>{if(selected>=0)motionMove(selected);},[selected,motionMove]);
 const mainWidth=Math.min(480,Math.max(210,width-92));
 const itemWidth=(measured||mainWidth)/4;
 const translateX=position.interpolate({inputRange:[0,3],outputRange:[0,itemWidth*3]});
 return <View pointerEvents="box-none" style={{position:'absolute',bottom:Math.max(insets.bottom,8)+8,
  left:12,right:12,alignItems:'center',zIndex:15}}>
  <View style={{width:'100%',maxWidth:560,flexDirection:'row',alignItems:'center',gap:9}}>
   <GlassSurface style={{flex:1,height:65,borderRadius:35,overflow:'hidden'}}>
    <View testID="floating-bottom-nav" onLayout={e=>setMeasured(e.nativeEvent.layout.width)} style={{flex:1}}>
    <Animated.View pointerEvents="none" style={{position:'absolute',left:4,top:4,width:measured?itemWidth-8:'22%',
     height:57,borderRadius:29,backgroundColor:'rgba(224,229,225,0.87)',transform:[{translateX}]}}/>
    <View style={{flex:1,flexDirection:'row',alignItems:'center',paddingHorizontal:3}}>
     {nav.map((item,index)=><Pressable key={item.route} accessibilityRole="button"
      accessibilityLabel={item.route==='/today'?'Food Log':item.label}
      accessibilityState={{selected:active===item.route}} aria-current={active===item.route?'page':undefined}
      onPress={()=>{motionMove(index);router.replace(item.route);}}
      style={{flex:1,height:62,justifyContent:'center',alignItems:'center',gap:1}}>
      <item.Icon size={24} strokeWidth={2.55} color={active===item.route?colors.accent:colors.ink}/>
      <Text numberOfLines={1} style={{fontSize:10.3,fontWeight:active===item.route?'600':'500',
       color:active===item.route?colors.accent:colors.ink}}>{item.label}</Text>
     </Pressable>)}
    </View>
    </View>
   </GlassSurface>
   <Pressable testID="today-log-food" accessibilityRole="button" accessibilityLabel="Log food"
    onPress={()=>logging.open()}
    style={({pressed})=>({width:62,height:62,borderRadius:32,alignItems:'center',justifyContent:'center',
     backgroundColor:colors.accent,transform:[{scale:pressed?1.04:1}]})}>
    <Plus size={30} strokeWidth={2.6} color="#FFFFFF"/>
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
const actionIcons={share:Share2,notifications:Bell,settings:Settings,edit:Pencil,close:X};
export function ScreenHeader({title,actions=[],onEdit,onClose,shareText,subtitle,compact=false}:{
 title:string;actions?:HeaderAction[];onEdit?:()=>void;onClose?:()=>void;shareText?:string;
 subtitle?:string;compact?:boolean;
}){
 const router=useRouter(),[notice,setNotice]=useState<'notifications'|'share'|null>(null);
 const share=async()=>{
  const message=shareText??'https://fitmacros-glass-experience-lab.vercel.app';
  try{
   if(Platform.OS!=='web'){await Share.share({message});return;}
   if(typeof navigator!=='undefined'&&navigator.share){await navigator.share({title:'fitmacros',text:message});return;}
   if(typeof navigator!=='undefined'&&navigator.clipboard){await navigator.clipboard.writeText(message);setNotice('share');return;}
   setNotice('share');
  }catch{setNotice('share');}
 };
 const doAction=(action:HeaderAction)=>{
  if(action==='settings')router.push('/settings');
  if(action==='edit')onEdit?.();
  if(action==='close')onClose?.();
  if(action==='notifications')setNotice('notifications');
  if(action==='share')void share();
 };
 return <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',
  gap:8,minHeight:compact?54:48}}>
  <View style={{flex:1,gap:0,justifyContent:'center'}}>
   <Text numberOfLines={1} style={{fontSize:compact?20:26,fontWeight:'600',letterSpacing:-.7,color:colors.ink}}>{title}</Text>
   {subtitle&&<Text numberOfLines={1} style={{fontSize:11.5,color:colors.ink}}>{subtitle}</Text>}
  </View>
  {actions.length>0&&<GlassSurface style={{flexDirection:'row',gap:3,borderRadius:30,padding:4}}>
   {actions.map(action=>{
    const Icon=actionIcons[action];
    return <Pressable key={action} accessibilityRole="button"
     accessibilityLabel={action==='edit'?'Edit widgets':action.charAt(0).toUpperCase()+action.slice(1)}
     onPress={()=>doAction(action)} style={({pressed})=>({width:40,height:40,borderRadius:20,
      justifyContent:'center',alignItems:'center',backgroundColor:pressed?'rgba(230,237,231,.75)':'transparent'})}>
     <Icon size={21} strokeWidth={2.35} color={colors.ink}/>
    </Pressable>;
   })}
  </GlassSurface>}
  <Modal transparent visible={notice!==null} animationType="fade" onRequestClose={()=>setNotice(null)}>
   <View style={{flex:1,backgroundColor:'rgba(0,0,0,.3)',justifyContent:'center',padding:22}}>
    <View style={{backgroundColor:'#FFFFFF',borderRadius:25,padding:22,gap:12,maxWidth:440,alignSelf:'center',width:'100%'}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <Text style={{fontSize:19,fontWeight:'600',color:colors.ink}}>{notice==='notifications'?'Notifications':'Share fitmacros'}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Close dialog" onPress={()=>setNotice(null)}
       style={{width:44,height:44,borderRadius:22,backgroundColor:'#F3F5F3',alignItems:'center',justifyContent:'center'}}>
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
export function Shell({active,children,stickyHeader}:{active:string;children:React.ReactNode;stickyHeader?:React.ReactNode|((condensed:boolean)=>React.ReactNode)}){
 const {width}=useWindowDimensions(),insets=useSafeAreaInsets(),{storageError}=useDemo();
 const focused=active==='/food-log'||active==='/manual'||active==='/metric';
 const wide=width>=850,logging=useLogging();
 const [scrollY,setScrollY]=useState(0);
 return <View style={{flex:1,backgroundColor:colors.canvas}}>
  <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
   scrollEventThrottle={16} onScroll={e=>{if(stickyHeader)setScrollY(e.nativeEvent.contentOffset.y);}}
   contentContainerStyle={{paddingHorizontal:wide?30:17,
    paddingTop:stickyHeader?Math.max(100,insets.top+79):wide?34:Math.max(14,insets.top+5),
    paddingBottom:focused?56:134,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:900}}>
   {storageError&&<View style={{padding:12,backgroundColor:'#FFF0E9',borderRadius:12,marginBottom:12}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
   </View>}
   {children}
  </ScrollView>
  {stickyHeader&&<View style={{position:'absolute',top:0,left:0,right:0,zIndex:12,
   paddingTop:Math.max(insets.top,8),paddingBottom:15,paddingHorizontal:wide?30:17}}
   pointerEvents="box-none">
   <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height:90,
    ...(Platform.OS==='web'?({background:'linear-gradient(to bottom,rgba(246,247,245,.9),rgba(246,247,245,.0))',
     backdropFilter:scrollY>40?'blur(10px)':'blur(0px)'} as unknown as ViewStyle):{backgroundColor:scrollY>65?'rgba(246,247,245,.8)':'transparent'})}}/>
   <View style={{width:'100%',maxWidth:900,alignSelf:'center'}}>{typeof stickyHeader==='function'?stickyHeader(scrollY>85):stickyHeader}</View>
  </View>}
  {!focused&&!logging.isOpen&&<NavBar active={active}/>}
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
