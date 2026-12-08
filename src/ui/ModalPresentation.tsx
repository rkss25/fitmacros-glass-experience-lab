import React,{useCallback,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Easing,Keyboard,KeyboardAvoidingView,Modal,PanResponder,Platform,Pressable,findNodeHandle,ScrollView,Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BottomSheet,Group,Host,RNHostView} from '@expo/ui/swift-ui';
import {ignoreSafeArea,interactiveDismissDisabled,presentationBackground,presentationDetents} from '@expo/ui/swift-ui/modifiers';
import {Share as ShareIcon,X,Eraser} from 'lucide-react-native';
import {EdgeBlur,ModalHeaderBlur} from './HeaderChrome';
import {HEADER_ACTION_SIZE,FIXED_MODAL_HEADER_HEIGHT,IOS_FIXED_MODAL_HEADER_HEIGHT,scrollBlurStrength,scrollHeaderGeometry,SCROLL_HEADER_FADE_TAIL,fixedModalTop,modalHeaderSideInset,modalHeaderVerticalPadding,CALENDAR_HEADER_TOP_PADDING,largeModalRadius,iosModalCornerRadius,useHeaderPillBounds} from './headerMaterialMath';
import {GlassControl,GlassSurface} from './GlassSurface';
import {ToastHost,ToastLayer,useToastPresentationHost} from './ToastMaster';
import {ConfirmActionGlyph} from './HeaderActionGlyph';
import {ConfirmationActions} from './ConfirmationActions';
import {positionAnchoredMenu,type Rect} from './modalGeometry';
import {colors,fixedModalElevation,fixedModalFill,spacing,radii,textRoles,compactDialogLayout} from './tokens';
import {FixedModalSurfaceContext,CompactDialogSurfaceContext} from './presentationSurface';
import {useAppearance} from './appearance';
import {bottomFloatingModalInsets,calendarFloatingWidth} from './safeAreaGeometry';
import {transitions} from './interactionMotion';
import {useReducedMotion} from './motionPreference';
import {isDesktopExperience} from './platformLayout';
import {setBottomTaskTabHidden} from './modalChromeVisibility';
import {createDismissGate} from './modalDismissGate';
import {fixedModalCheckDisabled} from './fixedModalCheck';

function useKeyboardHeight(enabled:boolean){
 const [height,setHeight]=useState(0);
 useEffect(()=>{
  if(!enabled)return;
  const show=Keyboard.addListener('keyboardDidShow',event=>setHeight(event.endCoordinates.height));
  const hide=Keyboard.addListener('keyboardDidHide',()=>setHeight(0));
  if(Platform.OS!=='web')return ()=>{show.remove();hide.remove();};
  const viewport=typeof window!=='undefined'?window.visualViewport:null;
  const measure=()=>{if(viewport)setHeight(Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop));};
  viewport?.addEventListener('resize',measure);
  viewport?.addEventListener('scroll',measure);
  return ()=>{show.remove();hide.remove();viewport?.removeEventListener('resize',measure);viewport?.removeEventListener('scroll',measure);};
 },[enabled]);
 return height;
}
/** One icon vocabulary for the shared FixedModal and calendar FloatingModal.
 * Outer glass/button ownership and native platform feedback are unchanged.
 */
function ModalActionGlyph({role,disabled=false}:{role:'close'|'confirm'|'share'|'erase';disabled?:boolean}){
 const ink=disabled?colors.quiet:colors.ink;
 switch(role){
  case 'close':return <X color={ink} size={22} strokeWidth={2.35}/>;
  case 'confirm':return <ConfirmActionGlyph/>;
  case 'share':return <ShareIcon color={ink} size={22} strokeWidth={2.35}/>;
  case 'erase':return <Eraser color={ink} size={22} strokeWidth={2.35}/>;
 }
}
type FloatingProps={
 visible:boolean;title?:string;titleIcon?:React.ReactNode;onClose:()=>void;children:React.ReactNode;
 /** Go to Date is the only content-sized, non-scrollable large floating calendar. */
 variant?:'default'|'calendar'|'bottomTask';
 fixedHeight?:number;
 onConfirm?:()=>void;confirmDisabled?:boolean;dismissDisabled?:boolean;canDismiss?:()=>boolean;confirmLabel?:string;dismissLabel?:string;
 placement?:'center'|'anchored';anchorRef?:React.RefObject<View|null>;anchorRect?:Rect|null;
 maxWidth?:number;scrollContent?:boolean;testID?:string;titleAlign?:'left'|'center';estimatedHeight?:number;
 spotlight?:boolean;onDismissComplete?:()=>void;onShow?:()=>void;
 /** Floating UI inside its existing FixedModal, not another UIKit Modal. */
 embedded?:boolean;
 /** Centered short dialogs use the compact grammar; larger calendar content opts out. */
 compactDialog?:boolean;
};
export function FloatingModal({visible,title,onClose,children,variant='default',
 onConfirm,confirmDisabled=false,dismissDisabled=false,canDismiss,confirmLabel='Confirm',dismissLabel='Cancel',
 placement='center',anchorRef,anchorRect,maxWidth=570,scrollContent=false,testID,
 titleAlign='center',estimatedHeight,titleIcon,spotlight=false,onDismissComplete,onShow,embedded=false,fixedHeight,compactDialog=true}:FloatingProps){
 const {width,height,fontScale}=useWindowDimensions(),insets=useSafeAreaInsets(),keyboardHeight=useKeyboardHeight(visible),reduceMotion=useReducedMotion();
 const [anchor,setAnchor]=useState<Rect|null>(null),[contentHeight,setContentHeight]=useState<number|null>(null);
 const [drag]=useState(()=>new Animated.Value(0)),[entrance]=useState(()=>new Animated.Value(16));
 const [appearScale]=useState(()=>new Animated.Value(1));
 const [scrollAtTop,setScrollAtTop]=useState(true);
 const focusBefore=useRef<{focus:()=>void}|null>(null);
 // Refs guard the whole dismissal transaction synchronously, even before a
 // React state flush. A stopped exit cannot later close a newly shown popup.
 const [dismissGate]=useState(()=>createDismissGate(visible));
 const toastPresentation=useToastPresentationHost(visible,Platform.OS==='ios'&&!embedded);
 useLayoutEffect(()=>{
  dismissGate.sync(visible);
  if(!visible){
   entrance.stopAnimation();appearScale.stopAnimation();drag.stopAnimation();
  }
 },[visible,dismissGate,entrance,appearScale,drag]);
 useEffect(()=>{
  if(!visible)return;
  if(Platform.OS==='web'&&typeof document!=='undefined')focusBefore.current=document.activeElement as HTMLElement;
  const trigger=anchorRef?.current;
  return ()=>{
   if(Platform.OS==='web')focusBefore.current?.focus?.();
   else if(trigger){const node=findNodeHandle(trigger);
    if(node)AccessibilityInfo.setAccessibilityFocus(node);}
  };
 },[visible,anchorRef]);
 const isCalendar=variant==='calendar';
 const isBottomTask=variant==='bottomTask';
 const calendarTabToken=useRef(Symbol('calendar-tab-visibility'));
 useLayoutEffect(()=>{
  if(isCalendar&&visible)setBottomTaskTabHidden(calendarTabToken.current,true);
  else if(Platform.OS!=='ios')setBottomTaskTabHidden(calendarTabToken.current,false);
 },[isCalendar,visible]);
 useEffect(()=>{
  const token=calendarTabToken.current;
  return ()=>setBottomTaskTabHidden(token,false);
 },[]);
 const completeDismiss=()=>{
  // Native onDismiss for an older presentation must not finish a reopened one.
  if(dismissGate.isVisible())return;
  setAnchor(null);setContentHeight(null);
  if(isCalendar)setBottomTaskTabHidden(calendarTabToken.current,false);
  toastPresentation.complete();
  onDismissComplete?.();
 };
 const open=!isCalendar&&!isBottomTask&&placement==='anchored';
 const compact=compactDialog&&!isCalendar&&!isBottomTask&&!open;
 const floatingPreset=Platform.OS==='ios'?transitions.floating.ios:
  open?transitions.floating.anchored:transitions.floating.centered;
 const usableHeight=Math.max(240,height-keyboardHeight-insets.top-insets.bottom);
 useEffect(()=>{
  if(!visible)return;
  // UIKit owns iOS entrance, rather than a competing JS slide and scale.
  if(Platform.OS==='ios'){entrance.setValue(0);appearScale.setValue(1);drag.setValue(0);return;}
  entrance.setValue(reduceMotion?0:floatingPreset.enterY);drag.setValue(0);
  appearScale.setValue(reduceMotion?1:floatingPreset.enterScale);
  Animated.parallel([
   Animated.timing(entrance,{toValue:0,duration:reduceMotion?0:floatingPreset.enterMs,
    easing:Easing.out(Easing.cubic),useNativeDriver:true}),
   Animated.timing(appearScale,{toValue:1,
    duration:reduceMotion?0:floatingPreset.enterMs,
    easing:Easing.out(Easing.cubic),useNativeDriver:true})
  ]).start();
 },[visible,floatingPreset,reduceMotion,entrance,drag,appearScale]);
 useEffect(()=>{
  if(!visible||!open||!anchorRef?.current)return;
  const measure=()=>anchorRef.current?.measureInWindow?.((x,y,w,h)=>{
   if(dismissGate.isVisible())setAnchor({x,y,width:w,height:h});
  });
  measure();
  if(Platform.OS!=='web')return;
  const update=()=>measure();
  window.addEventListener('resize',update);window.addEventListener('scroll',update,true);
  return ()=>{window.removeEventListener('resize',update);window.removeEventListener('scroll',update,true);};
 },[visible,open,anchorRef,width,height,keyboardHeight,dismissGate]);
 const requestClose=useCallback(()=>{
  if(dismissDisabled||canDismiss?.()===false)return;
  const cycle=dismissGate.begin();
  if(cycle===null)return;
  if(Platform.OS==='ios'||reduceMotion){onClose();return;}
  Animated.parallel([
   Animated.timing(entrance,{toValue:floatingPreset.exitY,
    duration:floatingPreset.exitMs,useNativeDriver:true}),
   Animated.timing(appearScale,{toValue:floatingPreset.exitScale,
    duration:floatingPreset.exitMs,useNativeDriver:true})
  ]).start(({finished})=>{
   if(!finished){dismissGate.cancel(cycle);return;}
   if(dismissGate.shouldComplete(cycle))onClose();
  });
 },[dismissGate,dismissDisabled,canDismiss,reduceMotion,onClose,entrance,floatingPreset,appearScale]);
 const pan=useMemo(()=>PanResponder.create({
  // The title alone owns drag dismissal. Content, scroll, controls and
  // anchored contextual options never enter this PanResponder.
  onMoveShouldSetPanResponder:(_,g)=>!dismissDisabled&&!open&&scrollAtTop&&g.dy>17&&Math.abs(g.dy)>Math.abs(g.dx)*1.4,
  onPanResponderMove:(_,g)=>drag.setValue(Math.max(0,g.dy)),
  onPanResponderRelease:(_,g)=>{
   if(g.dy>120||(g.dy>38&&g.vy>1.15)){
    drag.setValue(0);requestClose();return;
   }
   if(reduceMotion)drag.setValue(0);
   else Animated.spring(drag,{toValue:0,useNativeDriver:true}).start();
  },
  onPanResponderTerminate:()=>{
   if(reduceMotion)drag.setValue(0);
   else Animated.spring(drag,{toValue:0,useNativeDriver:true}).start();
  }
 }),[drag,requestClose,scrollAtTop,open,reduceMotion,dismissDisabled]);
 const originalContentWidth=open?Math.min(230,width-24):Math.min(maxWidth,width-2*(isBottomTask?spacing.sm:spacing.screen));
 const accessibleDialog=fontScale>1.25||width<350;
 const contentWidth=compact?Math.min(originalContentWidth,accessibleDialog?maxWidth:compactDialogLayout.maxWidth,
  width-2*(accessibleDialog?compactDialogLayout.accessibleSideInset:compactDialogLayout.sideInset)):originalContentWidth;
 const maxHeight=compact?Math.max(0,height-keyboardHeight-insets.top-insets.bottom-24):Math.max(180,usableHeight-24);
 // Voice has one fixed task height, independent of transcript size or keyboard
 // dismiss animation; clamp solely when the physical viewport is smaller.
 const bottomTaskHeight=isBottomTask?Math.min(fixedHeight??352,
  Math.max(180,height-insets.top-insets.bottom-2*spacing.sm)):undefined;
 const currentAnchor=anchorRect??anchor;
 // Measure the actual popup once before revealing the anchored surface.
 // A previously unmeasured anchor must never paint in the screen center.
 const placementInfo=currentAnchor&&open&&(estimatedHeight!==undefined||contentHeight!==null)?
  positionAnchoredMenu(currentAnchor,{
   width,height,top:insets.top,
   bottom:Math.max(insets.bottom+keyboardHeight,
    insets.bottom+(!isDesktopExperience(Platform.OS,width)?92:0))
  },{width:contentWidth,height:Math.min(maxHeight,estimatedHeight??contentHeight??220)}):null;
 const needsPosition=open&&!placementInfo;
 const position:ViewStyle=open?(placementInfo?{
  position:'absolute',left:placementInfo.left,top:placementInfo.top,width:contentWidth,
  maxHeight:placementInfo.height
 }:{position:'absolute',left:0,top:0,width:contentWidth,maxHeight}):
 {width:contentWidth,...(isBottomTask?{height:bottomTaskHeight}:{maxHeight})};
 // Go to Date is bottom-floating and content-sized instead of viewport-percentage sized.
 const calendarWidth=calendarFloatingWidth(width);
 const calendarSideInset=(width-calendarWidth)/2;
 const calendarRadius=Platform.OS==='ios'?iosModalCornerRadius(insets.top,(width-calendarWidth)/2):largeModalRadius(width);
 const calendarHeaderHeight=60;
 const calendarHeaderTopPadding=CALENDAR_HEADER_TOP_PADDING;
 const calendarHeaderVertical=modalHeaderVerticalPadding(Platform.OS==='ios',calendarHeaderHeight,HEADER_ACTION_SIZE,calendarHeaderTopPadding);
 const calendarHeaderInset=modalHeaderSideInset(calendarRadius,
  calendarHeaderHeight-calendarHeaderVertical.top-calendarHeaderVertical.bottom,HEADER_ACTION_SIZE,
  calendarHeaderTopPadding+calendarHeaderVertical.top);
 const modalCurve=Platform.OS==='ios'?{borderCurve:'continuous' as const}:{};
 // Preserve the existing unresolved radius proxy; narrower content is not
 // evidence of native adaptive curvature and must not extend that proxy.
 const floatingRadius=Platform.OS==='ios'&&!open?iosModalCornerRadius(insets.top,(width-originalContentWidth)/2):radii.floating;
 const calendarMaxHeight=Math.max(320,height-insets.top-insets.bottom-16);
 const calendarInsets=bottomFloatingModalInsets(insets.bottom,calendarSideInset);
 const calendarBody=<View style={{flex:1,alignItems:'center',justifyContent:'flex-end',
  paddingTop:insets.top+8,paddingBottom:calendarInsets.outer}}>
  {/* Calendar is X-dismiss only; background never closes date browsing. */}
  <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,bottom:0}}/>
  <Animated.View testID={testID??'floating-calendar'} style={{
   width:calendarWidth,maxHeight:calendarMaxHeight,
   borderRadius:calendarRadius,...modalCurve,overflow:'hidden',
   ...(Platform.OS==='ios'?{}:{transform:[{translateY:entrance}]})}}>
   <GlassSurface variant="popup" radius={calendarRadius} modalShell interactive
    style={{width:'100%',borderRadius:calendarRadius,...modalCurve}}>
    <View style={{paddingTop:calendarHeaderTopPadding,paddingHorizontal:calendarHeaderInset,
     paddingBottom:calendarInsets.inner,gap:10}}>
     <View testID="floating-calendar-header" style={{height:calendarHeaderHeight,flexDirection:'row',
       paddingTop:calendarHeaderVertical.top,paddingBottom:calendarHeaderVertical.bottom,
      alignItems:'center',justifyContent:'space-between',gap:10}}>
      <GlassControl label={dismissLabel} onPress={requestClose} disabled={dismissDisabled} holdPreview={false}
       style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}><ModalActionGlyph role="close"/></GlassControl>
      <Text accessibilityRole="header" numberOfLines={1}
       style={{flex:1,textAlign:'center',fontSize:16,fontWeight:'600',color:colors.ink}}>{title}</Text>
      {onConfirm?<GlassControl variant="solidAccent" testID="floating-calendar-confirm"
       label={confirmLabel} disabled={confirmDisabled} onPress={onConfirm} holdPreview={false}
       style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
       <ModalActionGlyph role="confirm"/>
      </GlassControl>:<View style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}/>}
     </View>
     <View testID="go-to-date-calendar-content">{children}</View>
    </View>
   </GlassSurface>
  </Animated.View>
 </View>;
 const body=<View style={{flex:1,alignItems:'center',justifyContent:isBottomTask?'flex-end':'center',
   paddingTop:insets.top,paddingBottom:isBottomTask?spacing.sm:insets.bottom+keyboardHeight}}>
   <Pressable testID="floating-outside-dismiss" accessibilityRole="button"
    accessibilityLabel="Dismiss dialog" disabled={dismissDisabled} onPress={requestClose}
    style={{position:'absolute',top:0,bottom:0,left:0,right:0,
     backgroundColor:compact?compactDialogLayout.backdrop:spotlight?'rgba(20,26,32,.18)':'transparent'}}/>
   <Animated.View testID={testID??'floating-modal'} pointerEvents={needsPosition?'none':'auto'}
    accessibilityRole="none" accessibilityElementsHidden={needsPosition}
    importantForAccessibility={needsPosition?'no-hide-descendants':'auto'}
    onLayout={e=>{
     if(open&&estimatedHeight===undefined&&e.nativeEvent.layout.height>0)
      setContentHeight(old=>old===e.nativeEvent.layout.height?old:e.nativeEvent.layout.height);
    }}
    style={[position,{borderRadius:floatingRadius,...modalCurve,
     opacity:needsPosition?0:1,
     ...(Platform.OS==='ios'?{}:{transform:[{translateY:Animated.add(entrance,drag)},{scale:appearScale}]})}]}>
    <GlassSurface testID={testID?testID+'-glass':undefined} variant="popup" radius={floatingRadius} modalShell style={{width:'100%',borderRadius:floatingRadius,...modalCurve,
     height:isBottomTask?'100%':undefined,maxHeight:placementInfo?.height??maxHeight}}>
     <View style={{borderRadius:floatingRadius,...modalCurve,overflow:'hidden',...(isBottomTask?{flex:1}:{}),
      ...(compact?{maxHeight,flexShrink:1}:{}),
      paddingTop:open?radii.floatingInset:compact?compactDialogLayout.contentInset:spacing.base,
      paddingBottom:isBottomTask?Math.max(spacing.base,insets.bottom-spacing.sm):open?radii.floatingInset:compact?compactDialogLayout.contentInset:spacing.base,
      paddingHorizontal:open?0:compact?compactDialogLayout.contentInset:spacing.base}}>
     <CompactDialogSurfaceContext.Provider value={compact}>
     {title?<View {...(!open&&Platform.OS!=='ios'?pan.panHandlers:{})}
      style={{flexDirection:'row',justifyContent:compact||titleAlign==='left'?'flex-start':'center',alignItems:'center',gap:8,
       ...(compact?{paddingHorizontal:compactDialogLayout.textInset,marginBottom:compactDialogLayout.headerGap}:{})}}>{titleIcon}
      <Text accessibilityRole="header" style={{...(compact?textRoles.floatingDialogTitle:{fontSize:open?15:18,fontWeight:'600' as const}),
      color:colors.ink,textAlign:compact||open?'left':titleAlign,paddingVertical:compact?4:open?8:6,
      paddingHorizontal:open?9:0,marginBottom:compact||open?0:8,...(compact?{flexShrink:1}:{})}}>{title}</Text></View>:null}
     {scrollContent||compact?<ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
      style={{flexShrink:1,...(compact?{flexGrow:0}:{})}} onScroll={e=>setScrollAtTop(e.nativeEvent.contentOffset.y<=1)}
      scrollEventThrottle={16}>{children}</ScrollView>:children}
     </CompactDialogSurfaceContext.Provider>
     </View>
    </GlassSurface>
   </Animated.View>
  </View>;
 // Embedded presentation is retained for existing short-lived overlays
 // inside a FixedModal; the large calendar is always a standalone FloatingModal.
 if(embedded)return visible?<ToastLayer><View testID={testID?testID+'-host':undefined}
  accessibilityViewIsModal
  style={{position:'absolute',top:0,right:0,bottom:0,left:0,zIndex:30}}>
  {body}
 <ToastHost top={spacing.sm}/>
 </View></ToastLayer>:null;
 return <ToastLayer><Modal visible={visible} transparent animationType={Platform.OS==='ios'?'fade':'none'} onRequestClose={isCalendar?()=>{}:requestClose}
  onShow={onShow} onDismiss={completeDismiss}
  statusBarTranslucent navigationBarTranslucent accessibilityViewIsModal>
  {isCalendar?calendarBody:body}
 <ToastHost enabled={toastPresentation.enabled} top={insets.top+spacing.sm}/>
 </Modal></ToastLayer>;
}
/** A native list or keyboard-aware task owns its viewport; FixedModal owns geometry and chrome. */
export type NativeFixedScrollBody={topInset:number;bottomInset:number;horizontalInset:number;safeAreaBottom:number;onScroll:(offsetY:number)=>void};
type FixedProps={
 visible:boolean;title:string;onClose:()=>void;onDismissComplete?:()=>void;onConfirm?:()=>void;children:React.ReactNode;
 dirty?:boolean;confirmDisabled?:boolean;dismissDisabled?:boolean;scrollContent?:boolean;scrollToEndSignal?:number;testID?:string;
 /** Optional bounded size for short fixed-modal content; the same shell/controls stay canonical. */
 contentHeightHint?:number;
 /** Opt-in native scrolling content: never nest a SwiftUI List inside the RN ScrollView. */
 nativeScrollBody?:(geometry:NativeFixedScrollBody)=>React.ReactNode;
 /** Camera alone renders full-bleed content inside the same native fixed sheet. */
 immersive?:boolean;
 /** Yield the sheet's vertical scrolling to an expanded nested month/year wheel. */
 contentScrollEnabled?:boolean;
 rightAction?:'check'|'share'|'none'|'erase';onShare?:()=>void;onErase?:()=>void;eraseDisabled?:boolean;dismissLabel?:string;confirmLabel?:string;
 floatingOverlay?:React.ReactNode;
};
/** Preserve conditional iOS FixedModal content until UIKit finishes the exit.
 * Non-iOS consumers retain immediate conditional unmount behavior.
 */
export function useFixedModalRetention<T>(current:T|null){
 const [retained,setRetained]=useState<T|null>(current);
 const [nativeDismissed,setNativeDismissed]=useState(false);
 // Native sheet dismissal may arrive before parent state becomes null.
 if(current!==null){
  if(retained!==current)setRetained(current);
  if(nativeDismissed)setNativeDismissed(false);
 }else if(nativeDismissed){
  if(retained!==null)setRetained(null);
  setNativeDismissed(false);
 }
 const onDismissComplete=useCallback(()=>{
  if(Platform.OS==='ios')setNativeDismissed(true);
 },[]);
 return {value:Platform.OS==='ios'?retained:current,visible:current!==null,onDismissComplete};
}

/**
 * Canonical iOS fixed task presentation. Expo UI supplies a genuine SwiftUI
 * sheet, its system corner/drag/transition and the matte sheet background.
 * RNHostView preserves existing RN editors, date fields, draft state, scroll
 * position and shared action/confirmation content inside that native sheet.
 * Neither PanResponder nor guessed iPhone corner radii drive this presenter.
 */
function NativeFixedModal({visible,title,onClose,onDismissComplete,onConfirm,children,dirty,
 confirmDisabled=false,dismissDisabled=false,scrollContent=true,contentScrollEnabled=true,scrollToEndSignal=0,testID,
 rightAction,onShare,onErase,eraseDisabled=false,dismissLabel='Cancel changes',
 confirmLabel='Save changes',floatingOverlay,contentHeightHint,immersive=false,nativeScrollBody}:FixedProps){
 const {height}=useWindowDimensions();
 const insets=useSafeAreaInsets();
 const headerPill=useHeaderPillBounds();
 const reduceMotion=useReducedMotion();
 const toastPresentation=useToastPresentationHost(visible,true);
 const [discard,setDiscard]=useState(false);
 const [measuredCompactHeight,setMeasuredCompactHeight]=useState<number|null>(null);
 const [compactTitle,setCompactTitle]=useState(false);
 // Only the existing shared top glass is scroll-gated. Never paint a
 // second header surface or a bottom blur/gradient overlay.
 const [nativeHeaderScroll,setNativeHeaderScroll]=useState(0);
 const scrollRef=useRef<ScrollView>(null);
 // Reset reused sheet ScrollView scroll state on each fresh presentation;
 // do not retain old content coordinates beneath the header.
 const [presentation,setPresentation]=useState({visible,scrollSession:0});
 const scrollSession=presentation.scrollSession;
 const lastScrollRequest=useRef(0);
 const lastDismissedSession=useRef(-1);
 if(presentation.visible!==visible){
  setPresentation({visible,scrollSession:scrollSession+(visible?1:0)});
  if(visible){
   setDiscard(false);
   setCompactTitle(false);
   setNativeHeaderScroll(0);
  }
 }
 const hasChanges=dirty===true;
 const saveDisabled=fixedModalCheckDisabled(confirmDisabled,dirty);
 const dismiss=()=>{
  if(dismissDisabled)return;
  if(hasChanges){setDiscard(true);return;}
  onClose();
 };
 const onNativeDismiss=()=>{
  if(lastDismissedSession.current>=scrollSession)return;
  lastDismissedSession.current=scrollSession;
  // SwiftUI invokes this after the native transition finishes.
  toastPresentation.complete();
  onDismissComplete?.();
 };
 const headerHeight=IOS_FIXED_MODAL_HEADER_HEIGHT;
 const scrollChrome=scrollHeaderGeometry(headerHeight,spacing.base);
 const maximumSheetHeight=Math.max(320,height-fixedModalTop(insets.top,true,headerPill?.top));
 const compactBodyHeight=measuredCompactHeight??contentHeightHint??0;
 const sheetHeight=contentHeightHint===undefined?maximumSheetHeight:
  Math.min(maximumSheetHeight,Math.max(310,Math.ceil(compactBodyHeight)+
   scrollChrome.contentStart+Math.max(insets.bottom,8)+spacing.lg));
 const onContentHeight=(next:number)=>{
  if(contentHeightHint===undefined||!Number.isFinite(next)||next<=0)return;
  setMeasuredCompactHeight(old=>old!==null&&Math.abs(old-next)<1?old:next);
 };
 const scrollToEnd=()=>{
  if(scrollToEndSignal<=lastScrollRequest.current)return;
  lastScrollRequest.current=scrollToEndSignal;
  scrollRef.current?.scrollToEnd({animated:!reduceMotion});
 };
 useEffect(()=>{
  if(scrollToEndSignal<=lastScrollRequest.current)return;
  lastScrollRequest.current=scrollToEndSignal;
  scrollRef.current?.scrollToEnd({animated:!reduceMotion});
 },[scrollToEndSignal,reduceMotion]);
 const handleNativeBodyScroll=useCallback((y:number)=>{
  if(!Number.isFinite(y))return;
  const next=y>60;
  setCompactTitle(previous=>previous===next?previous:next);
  const opticalOffset=Math.max(0,Math.min(28,Math.round(y/4)*4));
  setNativeHeaderScroll(previous=>previous===opticalOffset?previous:opticalOffset);
 },[]);
 const action=rightAction??(onConfirm?'check':'none');
 const sideInset=spacing.screen; // Native sheet owns outer curvature; controls align to the shared screen inset.
 const nativeHeader=<View testID="fixed-modal-header" style={{
  height:headerHeight,paddingHorizontal:sideInset,flexDirection:'row',
  alignItems:'center',justifyContent:'space-between',gap:10}}>
  <GlassControl label={dismissLabel} onPress={dismiss} disabled={dismissDisabled} holdPreview={false}
   style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <ModalActionGlyph role="close"/>
  </GlassControl>
  <Text accessibilityRole="header" numberOfLines={1}
   style={{flex:1,textAlign:'center',fontSize:compactTitle?16:19,
    fontWeight:'600',color:colors.ink}}>{title}</Text>
  {action==='check'&&onConfirm?<GlassControl variant="solidAccent"
   testID="fixed-modal-confirm" label={confirmLabel} onPress={onConfirm}
   disabled={saveDisabled} style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <ModalActionGlyph role="confirm"/>
  </GlassControl>:action==='share'&&onShare?
   <GlassControl label="Share Nutrient Totals" onPress={onShare}
    style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
    <ModalActionGlyph role="share"/>
   </GlassControl>:action==='erase'&&onErase?
   <GlassControl label="Clear Notifications" onPress={onErase} disabled={eraseDisabled}
    style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
    <ModalActionGlyph role="erase" disabled={eraseDisabled}/>
   </GlassControl>:<View style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}/>}
 </View>;
 return <Host style={{width:1,height:1}}>
  <BottomSheet isPresented={visible} onDismiss={onNativeDismiss}
   onIsPresentedChange={next=>{if(!next&&visible&&!hasChanges&&!dismissDisabled)onClose();}}>
   <Group modifiers={[
    presentationDetents([{height:Math.round(sheetHeight)}]),
    presentationBackground(fixedModalFill),
    // RNHostView must reach the physical bottom of the fixed sheet;
    // otherwise its ScrollView is cut short at the container safe-area
    // boundary, producing the straight black stripe in Edit Goals.
    ignoreSafeArea({edges:'bottom',regions:'container'}),
    interactiveDismissDisabled(hasChanges||dismissDisabled)
   ]}>
    <RNHostView>
   {immersive?<View testID={testID??'fixed-modal-immersive'} style={{flex:1,backgroundColor:'#08090B'}}>{children}<ToastHost enabled={toastPresentation.enabled} top={spacing.sm}/></View>:
   <View testID={testID??'fixed-modal'} style={{flex:1,backgroundColor:fixedModalFill}}>
    {nativeScrollBody?<React.Fragment key={scrollSession}>{nativeScrollBody({
      topInset:scrollChrome.contentStart,bottomInset:Math.max(insets.bottom,8)+spacing.lg,
      horizontalInset:spacing.screen,safeAreaBottom:insets.bottom,onScroll:handleNativeBodyScroll
     })}</React.Fragment>:scrollContent?<ScrollView key={scrollSession} ref={scrollRef} scrollEnabled={contentScrollEnabled}
     keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
     contentInsetAdjustmentBehavior="never" onContentSizeChange={scrollToEnd}
     scrollEventThrottle={16} onScroll={e=>{
      handleNativeBodyScroll(e.nativeEvent.contentOffset.y);
     }} style={{flex:1}} contentContainerStyle={{
      paddingHorizontal:spacing.screen,paddingTop:scrollChrome.contentStart,
      paddingBottom:Math.max(insets.bottom,8)+spacing.lg,
      ...(contentHeightHint===undefined?{flexGrow:1}:{})}}>
     {contentHeightHint===undefined?children:
      <View onLayout={e=>onContentHeight(e.nativeEvent.layout.height)}>{children}</View>}
    </ScrollView>:
    <View style={{flex:1,paddingHorizontal:spacing.screen,paddingTop:scrollChrome.contentStart,
     paddingBottom:Math.max(insets.bottom,8)+spacing.sm}}>{children}</View>}
    <View pointerEvents="box-none" style={{position:'absolute',top:0,left:0,right:0,
     height:scrollChrome.fadeBottom,zIndex:10}}>
     {/* The native glass covers the COMPLETE fixed 78pt header so the
         centered 44pt buttons have equal top/bottom clearance (17pt).
         The existing 28pt optical fade continues below without another
         glass surface, background, or footer. */}
     <EdgeBlur edge="top" height={scrollChrome.fadeBottom}
      glassHeight={headerHeight}
      strength={scrollBlurStrength(nativeHeaderScroll,0,SCROLL_HEADER_FADE_TAIL)} fixedSheet/>
     {nativeHeader}
    </View>
    <FloatingModal embedded visible={discard&&visible} title="Discard changes?"
     titleAlign="left" maxWidth={390} spotlight onClose={()=>setDiscard(false)}
     testID="native-inline-discard-confirmation">
     <ConfirmationActions visible={discard&&visible}
      message="Your unsaved changes will be lost." cancelLabel="Keep"
      confirmLabel="Discard" onCancel={()=>setDiscard(false)}
      onConfirm={()=>{setDiscard(false);onClose();}}/>
    </FloatingModal>
    {floatingOverlay}
   <ToastHost enabled={toastPresentation.enabled} top={spacing.sm}/>
   </View>}
    </RNHostView>
   </Group>
  </BottomSheet>
 </Host>;
}

/** One semantic FixedModal API: native SwiftUI on iOS, retained legacy
 * renderer only for non-iOS compatibility, never a parallel iOS route. */
export function FixedModal(props:FixedProps){
 return <FixedModalSurfaceContext.Provider value={true}><ToastLayer>
  {Platform.OS==='ios'?<NativeFixedModal {...props}/>:<LegacyFixedModal {...props}/>}
 </ToastLayer></FixedModalSurfaceContext.Provider>;
}

/** Historic non-iOS renderer, not reachable on the authorized iOS Lab. */
/** Fixed presentation: backdrop appears at once, and only the bottom sheet moves. */
function LegacyFixedModal({visible,title,onClose,onDismissComplete,onConfirm,children,dirty,
 confirmDisabled=false,dismissDisabled=false,scrollContent=true,contentScrollEnabled=true,scrollToEndSignal=0,testID,rightAction,onShare,onErase,eraseDisabled=false,dismissLabel='Cancel changes',confirmLabel='Save changes',floatingOverlay,contentHeightHint,nativeScrollBody}:FixedProps){
 const {height}=useWindowDimensions(),insets=useSafeAreaInsets();
 const {isDark}=useAppearance();
 const headerPill=useHeaderPillBounds();
 const keyboardHeight=useKeyboardHeight(visible),reduceMotion=useReducedMotion();
 const [mounted,setMounted]=useState(visible),[discard,setDiscard]=useState(false);
 const [lastVisible,setLastVisible]=useState(visible);
 const dismissalPending=useRef(false),dismissalNotified=useRef(false);
 const [blurOffset,setBlurOffset]=useState(0);
 // Only explicitly compact fixed sheets (Notifications) measure their actual
 // intrinsic body. Other task sheets retain their full-height scrolling role.
 const [measuredCompactHeight,setMeasuredCompactHeight]=useState<number|null>(null);
 const onCompactBodyLayout=(nextHeight:number)=>{
  if(contentHeightHint===undefined||!Number.isFinite(nextHeight)||nextHeight<=0)return;
  setMeasuredCompactHeight(previous=>previous!==null&&Math.abs(previous-nextHeight)<1?previous:nextHeight);
 };
 // React-recommended guarded prop/state synchronization during render:
 // mount immediately on reopen; leave mounted while the exit animation completes.
 if(lastVisible!==visible){
  setLastVisible(visible);
  if(visible){setMounted(true);setDiscard(false);setBlurOffset(0);}
 }
 // React state detachment is not the same as native UIKit dismissal.
 // On iOS report completion ONLY when Modal.onDismiss confirms the native surface is gone.
 const reportDismiss=useCallback(()=>{
  if(!dismissalPending.current||dismissalNotified.current)return;
  dismissalPending.current=false;
  dismissalNotified.current=true;
  onDismissComplete?.();
 },[onDismissComplete]);
 useEffect(()=>{
  if(visible){dismissalPending.current=false;dismissalNotified.current=false;}
  else if(mounted){dismissalPending.current=true;}
  else if(Platform.OS!=='ios')reportDismiss();
 },[visible,mounted,reportDismiss]);
 const wasOpen=useRef(false);
 const [drag]=useState(()=>new Animated.Value(0)),[sheetY]=useState(()=>new Animated.Value(height));
 const [scrollY]=useState(()=>new Animated.Value(0)),[scrollAtTop,setScrollAtTop]=useState(true);
 const focusBefore=useRef<{focus:()=>void}|null>(null);
 const contentScrollRef=useRef<ScrollView>(null);
 const lastScrollRequest=useRef(0);
 const onFixedContentSizeChange=()=>{
  if(scrollToEndSignal>lastScrollRequest.current){
   lastScrollRequest.current=scrollToEndSignal;
   contentScrollRef.current?.scrollToEnd({animated:!reduceMotion});
  }
 };
 const usable=Math.max(320,height-keyboardHeight);
 // Keep the original header mounted and interactive below the native modal.
 // The modal top follows its glass capsule and starts 1 point above its edge;
 // the safe-area minimum keeps it below the Dynamic Island or camera cutout.
 const modalTop=fixedModalTop(insets.top,Platform.OS==='ios',headerPill?.top);
 const maximumSheetHeight=Math.max(0,usable-modalTop);
 const compactBodyHeight=measuredCompactHeight??contentHeightHint??0;
 const sheetHeight=contentHeightHint===undefined?maximumSheetHeight:
  Math.min(maximumSheetHeight,Math.max(310,Math.ceil(compactBodyHeight)+
   (Platform.OS==='ios'?IOS_FIXED_MODAL_HEADER_HEIGHT:FIXED_MODAL_HEADER_HEIGHT)+
   16+Math.max(insets.bottom,8)+spacing.lg));
 const topRadius=Platform.OS==='ios'?iosModalCornerRadius(insets.top):radii.fixedModalTop;
 useEffect(()=>{
  if(!mounted)return;
  if(visible){
   if(!wasOpen.current){
    wasOpen.current=true;
    scrollY.setValue(0);
    sheetY.setValue(reduceMotion?0:sheetHeight);
    Animated.timing(sheetY,{toValue:0,duration:reduceMotion?0:transitions.fixed.enterMs,
     easing:Easing.out(Easing.cubic),useNativeDriver:true}).start();
   }
  }else{
   wasOpen.current=false;
   Animated.timing(sheetY,{toValue:sheetHeight,duration:reduceMotion?0:transitions.fixed.exitMs,useNativeDriver:true})
    .start(({finished})=>{if(finished)setMounted(false);});
  }
 },[visible,mounted,sheetY,sheetHeight,reduceMotion,scrollY]);
 useEffect(()=>{
  if(visible)drag.setValue(0);
 },[visible,drag]);
 useEffect(()=>{
  if(!visible)return;
  if(Platform.OS==='web'&&typeof document!=='undefined')focusBefore.current=document.activeElement as HTMLElement;
  return ()=>{if(Platform.OS==='web')focusBefore.current?.focus?.();};
 },[visible]);
 // Existing task sheet owns confirmation, on all platforms. Never stack
 // an iOS Alert over the React Native Modal containing the edited draft.
 const dismiss=useCallback(()=>{
  if(dismissDisabled)return;
  if(dirty){setDiscard(true);return;}
  onClose();
 },[dirty,dismissDisabled,onClose]);
 const pan=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>!dismissDisabled&&scrollAtTop&&g.dy>20&&Math.abs(g.dy)>Math.abs(g.dx)*1.5,
  onPanResponderMove:(_,g)=>drag.setValue(Math.max(0,g.dy)),
  onPanResponderRelease:(_,g)=>{
   if(g.dy>145||(g.dy>55&&g.vy>1.2)){
    // Reset the sheet before opening the inline dirty-edit confirmation:
    // otherwise the entire task stays shifted beneath its own dialog.
    drag.stopAnimation();drag.setValue(0);dismiss();return;
   }
   if(reduceMotion)drag.setValue(0);
   else Animated.spring(drag,{toValue:0,useNativeDriver:true}).start();
  },
  onPanResponderTerminate:()=>{
   if(reduceMotion)drag.setValue(0);
   else Animated.spring(drag,{toValue:0,useNativeDriver:true}).start();
  }
 }),[drag,scrollAtTop,dismiss,reduceMotion,dismissDisabled]);
 const action=rightAction??(onConfirm?'check':'none');
 const saveDisabled=fixedModalCheckDisabled(confirmDisabled,dirty);
 const headerHeight=Platform.OS==='ios'?IOS_FIXED_MODAL_HEADER_HEIGHT:FIXED_MODAL_HEADER_HEIGHT;
 const headerActionSize=HEADER_ACTION_SIZE;
 // Align the existing 68pt fallback/78pt native row without changing its
 // height or the sheet's absolute, measured cover position.
 const headerVertical=modalHeaderVerticalPadding(Platform.OS==='ios',headerHeight,headerActionSize);
 const headerSideInset=modalHeaderSideInset(topRadius,
  headerHeight-headerVertical.top-headerVertical.bottom,headerActionSize,headerVertical.top);
 const contentInset=headerHeight+16;
 const headerTitleSize=scrollY.interpolate({inputRange:[0,95],outputRange:[19,16],extrapolate:'clamp'});
 return <>
  <Modal visible={mounted} transparent animationType="none" statusBarTranslucent
   navigationBarTranslucent onRequestClose={dismiss} onDismiss={Platform.OS==='ios'?reportDismiss:undefined} accessibilityViewIsModal>
   <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined}
    style={{flex:1,justifyContent:'flex-end'}}>
    <Pressable testID="fixed-modal-backdrop" accessibilityRole="button" accessibilityLabel="Dismiss sheet"
     disabled={dismissDisabled} onPress={dismiss} style={{position:'absolute',top:0,bottom:0,left:0,right:0,
      backgroundColor:isDark?fixedModalElevation.darkBackdrop:fixedModalElevation.lightBackdrop}}/>
    <Animated.View testID={testID??'fixed-modal'} style={{height:sheetHeight,width:'100%',
     borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius,...(Platform.OS==='ios'?{borderCurve:'continuous' as const}:{}),
     backgroundColor:fixedModalFill,
     shadowColor:'#000000',shadowOffset:{width:0,height:-5},
     shadowOpacity:isDark?fixedModalElevation.darkShadowOpacity:0,
     shadowRadius:isDark?fixedModalElevation.darkShadowRadius:0,
     elevation:isDark?10:0,
     transform:[{translateY:Animated.add(sheetY,drag)}]}}>
     <View style={{flex:1,backgroundColor:fixedModalFill,borderTopLeftRadius:topRadius,
      borderTopRightRadius:topRadius,...(Platform.OS==='ios'?{borderCurve:'continuous' as const}:{}),overflow:'hidden'}}>
     {nativeScrollBody?nativeScrollBody({topInset:contentInset,bottomInset:Math.max(insets.bottom,8)+spacing.lg,
      horizontalInset:spacing.screen,safeAreaBottom:insets.bottom,onScroll:y=>{
       scrollY.setValue(y);const progress=Math.min(24,Math.max(0,Math.round(y)));setBlurOffset(previous=>previous===progress?previous:progress);setScrollAtTop(y<=1);
      }}):scrollContent?<ScrollView scrollEnabled={contentScrollEnabled} ref={contentScrollRef} onContentSizeChange={onFixedContentSizeChange}
      keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
      style={{flex:1}} contentInsetAdjustmentBehavior="never"
      scrollEventThrottle={16}
      onScroll={e=>{
       const y=e.nativeEvent.contentOffset.y;
       scrollY.setValue(y);
       // The header veil saturates at 24pt on ALL platforms; never force
       // thousands of component rerenders during a long native/web scroll.
       const headerProgress=Math.min(24,Math.max(0,Math.round(y)));
       setBlurOffset(previous=>previous===headerProgress?previous:headerProgress);
       setScrollAtTop(y<=1);
      }}
      contentContainerStyle={{paddingHorizontal:spacing.screen,
       paddingBottom:Math.max(insets.bottom,8)+spacing.lg,
       paddingTop:contentInset,...(contentHeightHint===undefined?{flexGrow:1}:{})}}>{contentHeightHint===undefined?
       children:<View onLayout={event=>onCompactBodyLayout(event.nativeEvent.layout.height)}>{children}</View>}</ScrollView>:
      <View style={{flex:1,paddingHorizontal:spacing.screen,paddingBottom:Math.max(insets.bottom,8)+spacing.sm,paddingTop:contentInset}}>{children}</View>}
     <View pointerEvents="box-none" style={{position:'absolute',top:0,left:0,right:0,zIndex:10}}>
      <ModalHeaderBlur height={Platform.OS==='ios'?headerHeight+16:headerHeight+28}
        strength={scrollBlurStrength(blurOffset,0,24)}/>
      {/* Only the centered title owns drag-to-dismiss on both native and fallback.
          Keep X and Check outside PanResponder so touch movement cannot steal their taps. */}
      <View testID="fixed-modal-header" style={{
       height:headerHeight,flexDirection:'row',alignItems:'center',
        paddingTop:headerVertical.top,paddingBottom:headerVertical.bottom,
       paddingHorizontal:headerSideInset,justifyContent:'space-between',gap:10}}>
       <GlassControl label={dismissLabel} onPress={dismiss} disabled={dismissDisabled} holdPreview={false} style={{width:headerActionSize,height:headerActionSize}}>
        <ModalActionGlyph role="close"/>
       </GlassControl>
       <Animated.Text {...pan.panHandlers} accessibilityRole="header" numberOfLines={1} style={{flex:1,textAlign:'center',
        fontSize:headerTitleSize,fontWeight:'600',color:colors.ink}}>{title}</Animated.Text>
       {action==='check'&&onConfirm?<GlassControl variant="solidAccent"
        testID="fixed-modal-confirm" label={confirmLabel} onPress={onConfirm} holdPreview={false}
        disabled={saveDisabled} style={{width:headerActionSize,height:headerActionSize}}>
        <ModalActionGlyph role="confirm"/>
       </GlassControl>:action==='share'&&onShare?<GlassControl label="Share Nutrient Totals" onPress={onShare} holdPreview={false}
        style={{width:headerActionSize,height:headerActionSize}}><ModalActionGlyph role="share"/></GlassControl>:
        action==='erase'&&onErase?<GlassControl label="Clear Notifications" onPress={onErase} disabled={eraseDisabled} holdPreview={false} style={{width:headerActionSize,height:headerActionSize}}><ModalActionGlyph role="erase" disabled={eraseDisabled}/></GlassControl>:
        <View style={{width:headerActionSize,height:headerActionSize}}/>}
      </View>
     </View>
      <FloatingModal embedded visible={discard&&visible} title="Discard changes?"
       titleAlign="left" maxWidth={390} spotlight
       onClose={()=>setDiscard(false)} testID="native-inline-discard-confirmation">
       <ConfirmationActions visible={discard&&visible}
        message="Your unsaved changes will be lost."
        cancelLabel="Keep" confirmLabel="Discard"
        onCancel={()=>setDiscard(false)}
        onConfirm={()=>{setDiscard(false);onClose();}}/>
      </FloatingModal>
     </View>
    </Animated.View>
    {floatingOverlay}
   <ToastHost enabled={visible} top={insets.top+spacing.sm}/>
   </KeyboardAvoidingView>
  </Modal>
  {/* Confirmation uses the same in-sheet owner on native iOS and fallback. */}
 </>;
}
