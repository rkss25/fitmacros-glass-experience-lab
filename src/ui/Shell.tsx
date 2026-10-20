import React,{createContext,useContext,useEffect,useState,useCallback} from 'react';
import {useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Animated,Modal,Platform,Pressable,ScrollView,Share,Text,View,useWindowDimensions} from 'react-native';
import {BarChart3,Bell,BookOpen,ChevronRight,FileSliders,NotebookPen,Plus,Settings2,Share2,X,Pencil} from 'lucide-react-native';
import {colors} from './tokens';
import {useDemo} from '../data/demo';

const nav=[
 {route:'/today' as const,label:'Logs',Icon:NotebookPen},
 {route:'/insights' as const,label:'Insights',Icon:BarChart3},
 {route:'/library' as const,label:'Library',Icon:BookOpen},
 {route:'/simulator' as const,label:'Simulator',Icon:FileSliders},
];
type NavMotion={position:Animated.Value;move:(slot:number)=>void};
const NavContext=createContext<NavMotion|null>(null);
export function NavMotionProvider({children}:{children:React.ReactNode}){
 const [position]=useState(()=>new Animated.Value(0));
 const move=useCallback((slot:number)=>{Animated.timing(position,{toValue:slot,duration:230,useNativeDriver:true}).start();},[position]);
 return <NavContext.Provider value={{position,move}}>{children}</NavContext.Provider>;
}
function NavBar({active}:{active:string}){
 const router=useRouter(),{width}=useWindowDimensions(),insets=useSafeAreaInsets();
 const motion=useContext(NavContext),[fallback]=useState(()=>new Animated.Value(0));
 const {position,move}=motion??{position:fallback,move:(slot:number)=>{fallback.setValue(slot);}};
 const [measured,setMeasured]=useState(0);
 const selected=nav.findIndex(n=>n.route===active);
 const slot=selected<0?0:selected<2?selected:selected+1;
 useEffect(()=>{if(selected>=0)move(slot);},[selected,slot,move]); 
 const slots=[nav[0]!,nav[1]!,null,nav[2]!,nav[3]!];
 const pillWidth=Math.min(560,Math.max(0,width-24));
 const sectionWidth=measured?measured/5:pillWidth/5;
 const translateX=position.interpolate({inputRange:[0,4],outputRange:[0,sectionWidth*4]});
 return <View pointerEvents="box-none" style={{position:'absolute',bottom:Math.max(insets.bottom,8)+8,
  left:12,right:12,alignItems:'center'}}>
  <View testID="floating-bottom-nav" onLayout={e=>setMeasured(e.nativeEvent.layout.width)}
   style={{width:'100%',maxWidth:560,height:79,borderRadius:44,backgroundColor:'#FFFFFF',
    borderWidth:1,borderColor:'#E7EAE8',shadowColor:'#1D2A24',shadowOpacity:.13,
    shadowOffset:{width:0,height:5},shadowRadius:18,elevation:7,overflow:'hidden'}}>
   <Animated.View pointerEvents="none" style={{position:'absolute',left:0,top:5,
    width:'20%',height:69,borderRadius:36,backgroundColor:'#FFE8DC',
    transform:[{translateX}]}}/>
   <View style={{flex:1,flexDirection:'row',alignItems:'center'}}>
    {slots.map((item,index)=>item===null?
     <Pressable key="plus" testID="today-log-food" accessibilityRole="button" accessibilityLabel="Log food"
      onPress={()=>router.push('/food-log')} style={({pressed})=>({flex:1,alignItems:'center',
       justifyContent:'center',height:77,transform:[{scale:pressed?1.05:1}]})}>
      <View style={{width:57,height:57,borderRadius:29,alignItems:'center',justifyContent:'center',
       backgroundColor:colors.accent,shadowColor:colors.accent,shadowOpacity:.24,
       shadowOffset:{width:0,height:3},shadowRadius:5,elevation:3}}>
       <Plus size={32} strokeWidth={3} color="#FFFFFF"/>
      </View>
     </Pressable>
    :<Pressable key={item.route} accessibilityRole="button" accessibilityLabel={item.route==='/today'?'Food Log':item.label}
      accessibilityState={{selected:active===item.route}}
      aria-current={active===item.route?'page':undefined}
      onPress={()=>{move(index);router.replace(item.route);}}
      style={{flex:1,height:76,alignItems:'center',justifyContent:'center',gap:1}}>
      <item.Icon size={28} strokeWidth={2.7} color={active===item.route?colors.accent:'#6F7B77'}/>
      <Text style={{fontSize:11.5,fontWeight:active===item.route?'700':'600',
       color:active===item.route?colors.accent:'#77817E'}} numberOfLines={1}>{item.label}</Text>
     </Pressable>)}
   </View>
  </View>
 </View>;
}
export function Logo({small=false}:{small?:boolean}){
 return <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
  <View style={{width:28,height:28,borderRadius:14,backgroundColor:colors.accent,
   alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'800',fontSize:18}}>f</Text></View>
  {!small&&<Text style={{fontSize:19,fontWeight:'700',letterSpacing:-.7,color:colors.ink}}>fitmacros</Text>}
 </View>;
}
type HeaderAction='share'|'notifications'|'settings'|'edit'|'close';
const actionIcons={share:Share2,notifications:Bell,settings:Settings2,edit:Pencil,close:X};
export function ScreenHeader({title,actions=[],onEdit,onClose,shareText}:{title:string;actions?:HeaderAction[];onEdit?:()=>void;onClose?:()=>void;shareText?:string}){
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
   gap:8,marginBottom:15,minHeight:48}}>
   <Text numberOfLines={1} style={{flex:1,fontSize:26,fontWeight:'700',letterSpacing:-.8,color:colors.ink}}>{title}</Text>
   <View style={{flexDirection:'row',gap:5}}>
    {actions.map(action=>{
     const Icon=actionIcons[action];
     return <Pressable key={action} accessibilityRole="button" accessibilityLabel={action==='edit'?'Edit widgets':action.charAt(0).toUpperCase()+action.slice(1)}
      onPress={()=>doAction(action)} style={({pressed})=>({width:44,height:44,borderRadius:22,
       backgroundColor:pressed?'#E7EAEC':'#FFFFFF',justifyContent:'center',alignItems:'center'})}>
      <Icon size={21} strokeWidth={2.35} color={colors.ink}/>
     </Pressable>;
    })}
   </View>
   <Modal transparent visible={notice!==null} animationType="fade" onRequestClose={()=>setNotice(null)}>
    <View style={{flex:1,backgroundColor:'rgba(20,30,28,.32)',justifyContent:'center',padding:22}}>
     <View style={{backgroundColor:'#FFFFFF',borderRadius:25,padding:22,gap:12,maxWidth:440,alignSelf:'center',width:'100%'}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
       <Text style={{fontSize:19,fontWeight:'700',color:colors.ink}}>{notice==='notifications'?'Notifications':'Share fitmacros'}</Text>
       <Pressable accessibilityRole="button" accessibilityLabel="Close dialog" onPress={()=>setNotice(null)}
        style={{width:44,height:44,borderRadius:22,backgroundColor:'#F0F2F1',alignItems:'center',justifyContent:'center'}}>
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
export function Shell({active,children}:{active:string;children:React.ReactNode;showAdd?:boolean}){
 const {width}=useWindowDimensions(),insets=useSafeAreaInsets(),{storageError}=useDemo();
 const focused=active==='/food-log'||active==='/manual'||active==='/metric';
 const wide=width>=850;
 return <View style={{flex:1,backgroundColor:'#F6F7F8'}}>
  <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
   contentContainerStyle={{paddingHorizontal:wide?30:17,paddingTop:wide?34:Math.max(14,insets.top+5),
    paddingBottom:focused?56:150,flexGrow:1,alignSelf:'center',width:'100%',maxWidth:900}}>
   {storageError&&<View style={{padding:12,backgroundColor:'#FFF0E9',borderRadius:12,marginBottom:12}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
   </View>}
   {children}
  </ScrollView>
  {!focused&&<NavBar active={active} />}
 </View>;
}
export function TextLink({title,route}:{title:string;route:Href}){
 const router=useRouter();
 return <Pressable accessibilityRole="link" onPress={()=>router.push(route)}
  style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:4}}>
   <Text style={{color:colors.accent,fontWeight:'700',fontSize:14}}>{title}</Text>
   <ChevronRight color={colors.accent} size={17}/>
 </Pressable>;
}
