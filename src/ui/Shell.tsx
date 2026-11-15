import React,{createContext,useCallback,useContext,useEffect,useRef,useState} from 'react';
import {usePathname,useRouter,type Href} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Pressable,ScrollView,Text,View} from 'react-native';
import {ChevronRight,type LucideIcon} from 'lucide-react-native';
import {colors,spacing} from './tokens';
import {useAppearance} from './appearance';
import {useDemo} from '../data/demo';
import {NativeMainToolbar} from './NativeMainToolbar';
export {GlassSurface} from './GlassSurface';

/** The app owns content and state; native Stack owns the title, toolbar,
 * scroll-edge treatment, back navigation and Liquid Glass interaction.
 */
export type HeaderAction='share'|'notifications'|'settings'|'more'|'edit'|'configure'|'create'|'close';
export type HeaderMenuAction={label:string;onPress:()=>void;destructive?:boolean;
 Icon?:LucideIcon;systemImage?:'calendar'|'trash'|'gearshape'|'doc.on.doc'|'carrot'|'frying.pan'|'fork.knife'|'plus'};
type MoreNavigation={openMore:()=>void;returnToMore:()=>void};
type NavigationState={lastMainRoute:React.MutableRefObject<'/today'|'/insights'|'/library'>};
const MoreContext=createContext<MoreNavigation|null>(null);
const NavigationContext=createContext<NavigationState|null>(null);
const ShellScrollContext=createContext(0);
export function useShellScrollProgress(){return useContext(ShellScrollContext);}
export function useMoreNavigation(){
 const value=useContext(MoreContext);
 if(!value)throw new Error('More navigation not available');
 return value;
}
export function useLastMainRoute(){return useContext(NavigationContext)?.lastMainRoute.current??'/today';}

/** Root data/navigation provider: no React Native header overlay is mounted. */
export function NavMotionProvider({children}:{children:React.ReactNode}){
 useAppearance();
 const router=useRouter(),pathname=usePathname();
 const lastMainRoute=useRef<'/today'|'/insights'|'/library'>('/today');
 useEffect(()=>{
  if(pathname==='/today'||pathname==='/insights'||pathname==='/library')
   lastMainRoute.current=pathname;
 },[pathname]);
 const openMore=useCallback(()=>router.push('/settings-hub'),[router]);
 const returnToMore=useCallback(()=>{
  if(router.canGoBack())router.back();
  else router.replace('/settings-hub');
 },[router]);
 return <NavigationContext.Provider value={{lastMainRoute}}>
  <MoreContext.Provider value={{openMore,returnToMore}}>{children}</MoreContext.Provider>
 </NavigationContext.Provider>;
}
export function Logo({small=false}:{small?:boolean}){
 return <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
  <View style={{width:28,height:28,borderRadius:14,backgroundColor:colors.accent,
   alignItems:'center',justifyContent:'center'}}>
   <Text style={{color:'white',fontWeight:'600',fontSize:18}}>f</Text>
  </View>
  {!small&&<Text style={{fontSize:19,fontWeight:'600',letterSpacing:-.7,color:colors.ink}}>fitmacros</Text>}
 </View>;
}

/** Main-tab native title/actions; the old absolute header and 209pt reservation
 * are removed. Props preserve all existing Logs/Insights/Library callbacks.
 */
export function ScreenHeader({title,actions=[],onEdit,onClose,shareText,
 contextAction,menuActions=[]}:{
 route:'/today'|'/insights'|'/library';
 title:string;actions?:HeaderAction[];onEdit?:()=>void;onClose?:()=>void;shareText?:string;
 subtitle?:string;compact?:boolean;progress?:number;dateProgress?:number;
 contextAction?:{label:string;onPress:()=>void};menuActions?:HeaderMenuAction[];
}){
 return <NativeMainToolbar title={title} actions={actions} shareText={shareText}
  onEdit={contextAction?.onPress??onEdit} onClose={onClose} menuActions={menuActions}/>;
}

/** Native navigation headers occupy their actual UIKit safe-area.
 * Screen content now flows below the system bar rather than an RN overlay.
 */
export function Shell({children,stickyHeader,scrollContent=true}:{
 active:string;children:React.ReactNode;
 stickyHeader?:React.ReactNode|((progress:number,dateProgress:number)=>React.ReactNode);
 scrollContent?:boolean;
}){
 useAppearance();
 const insets=useSafeAreaInsets(),{storageError}=useDemo();
 const [scrollY,setScrollY]=useState(0);
 const header=typeof stickyHeader==='function'?stickyHeader(0,0):stickyHeader;
 const content=<>
  {storageError&&<View style={{padding:12,backgroundColor:colors.paper,
   borderRadius:12,marginBottom:12}}>
   <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{storageError}</Text>
  </View>}
  <ShellScrollContext.Provider value={Math.min(1,Math.max(0,scrollY/170))}>
   {children}
  </ShellScrollContext.Provider>
 </>;
 return <View style={{flex:1,backgroundColor:colors.canvas}}>
  {header}
  {scrollContent?
   <ScrollView testID="screen-scroll" style={{flex:1}}
    contentInsetAdjustmentBehavior="automatic"
    keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
    scrollEventThrottle={16}
    onScroll={event=>{
     const y=Math.max(0,Math.min(240,event.nativeEvent.contentOffset.y));
     const next=Math.round(y/4)*4;
     setScrollY(old=>old===next?old:next);
    }}
    contentContainerStyle={{paddingHorizontal:spacing.screen,paddingTop:spacing.md,
     paddingBottom:Math.max(insets.bottom,8)+spacing.xxl,
     flexGrow:1,alignSelf:'center',width:'100%',maxWidth:900}}>
    {content}
   </ScrollView>:
   <View testID="screen-native-list-container" style={{
    flex:1,alignSelf:'center',width:'100%',maxWidth:900,paddingTop:spacing.xs}}>
    {content}
   </View>}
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
