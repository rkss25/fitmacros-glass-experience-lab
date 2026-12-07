import {showToast} from './ToastMaster';
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Animated,Platform,Pressable,Text,View,type ViewStyle} from 'react-native';
import {Host,List,Section,HStack,Spacer,RNHostView} from '@expo/ui/swift-ui';
import {environment,listStyle,scrollContentBackground,listSectionSpacing,listSectionMargins,listRowInsets,listRowBackground,listRowSeparator,listRowSeparatorTint,alignmentGuide,frame,scrollIndicators,accessibilityHidden,useScrollGeometryChange} from '@expo/ui/swift-ui/modifiers';
import {useReducedMotion} from './motionPreference';
import {motion} from './interactionMotion';
import {LockKeyhole,Minus,MoveDown,MoveUp,Plus} from 'lucide-react-native';
import {FixedModal,useFixedModalRetention,type NativeFixedScrollBody} from './ModalPresentation';
import {useDemo} from '../data/demo';
import {useDurableAction} from './useDurableAction';
import type {WidgetMetric} from '../domain/types';
import {widgetMetricGroups as sections,type WidgetMetricGroup} from '../domain/nutrientGroups';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {colors,spacing,fixedModalCardFill,fixedModalCardSurface,sectionStackGap,mattePaint} from './tokens';
import {useMattePress} from './useMattePress';
import {useAppearance} from './appearance';
import {GroupedPressHighlight,MatteAction} from './MatteAction';
import {ManagerSectionHeading,managerMenuRow,managerListRowStyle} from './SharedList';
import {FlatIconAction} from './FlatIconAction';
import {MetricGlyph} from './MetricGlyph';
import {moveMetric,reorderMovableWidgets,normalizeGoalMetrics,normalizeInsightMetrics,isGoalMetric} from './widgetPresets';
const fullWidgetLabel=(metric:WidgetMetric)=>nutrientDisplayLabel(metric,'full');


type Kind='goals'|'insights';
const actionHit={width:44,height:44,justifyContent:'center' as const,alignItems:'center' as const};
function metricCategory(metric:WidgetMetric):string{
 if(metric==='streak')return 'Activity';
 if(metric==='calories')return 'Energy';
 if(metric==='water')return 'Hydration';
 const group=sections.find(s=>s.metrics.includes(metric));
 return group?.title??'Other';
}
/** Reorder motion is a FLIP transform: existing rows trade places without a layout jump.
 * Only the widget whose arrow was tapped gets a temporary material highlight. */
function ReorderRow({metric,index,reordering,moving,children,style}:{
 metric:WidgetMetric;index:number;reordering:boolean;moving:boolean;
 children:React.ReactNode;style:ViewStyle;
}){
 const [translate]=useState(()=>new Animated.Value(0));
 const [highlight]=useState(()=>new Animated.Value(0));
 const previous=useRef(index);
 const measuredHeight=useRef(62);
 const reduced=useReducedMotion();
 useLayoutEffect(()=>{
  const from=previous.current;previous.current=index;
  // iOS layout relocation stays on one native mechanism: no mixed-driver FLIP transforms.
  if(Platform.OS==='ios')return;
  if(from===index||!reordering||reduced){
   translate.stopAnimation();translate.setValue(0);
   highlight.stopAnimation();highlight.setValue(0);
   return;
  }
  translate.stopAnimation(value=>{
   translate.setValue(value+(from-index)*measuredHeight.current);
   Animated.timing(translate,{toValue:0,duration:motion.reorder,useNativeDriver:true}).start();
  });
  highlight.stopAnimation();
  if(moving)Animated.sequence([
   Animated.timing(highlight,{toValue:1,duration:70,useNativeDriver:false}),
   Animated.delay(175),
   Animated.timing(highlight,{toValue:0,duration:140,useNativeDriver:false}),
  ]).start();
  else highlight.setValue(0);
 },[index,reordering,moving,reduced,translate,highlight]);
 useEffect(()=>{
  if(Platform.OS!=='ios'||!reordering||!moving||reduced)return;
  highlight.stopAnimation();
  Animated.sequence([
   Animated.timing(highlight,{toValue:1,duration:60,useNativeDriver:false}),
   Animated.delay(110),
   Animated.timing(highlight,{toValue:0,duration:100,useNativeDriver:false})
  ]).start();
  return ()=>highlight.stopAnimation();
 },[index,reordering,moving,reduced,highlight]);
 // Index is part of the native highlight trigger: repeated Up/Down on the SAME row
 // must replay feedback even though movingMetric itself has not changed.
 // Keep the rectangular row opaque and its separator straight. Use the same full-row plane; the parent card owns outer corners.
 // The opaque base prevents labels showing through during FLIP transitions.
 return <Animated.View onLayout={e=>{measuredHeight.current=e.nativeEvent.layout.height;}}
  style={[style,{overflow:'hidden',backgroundColor:fixedModalCardFill,
  transform:Platform.OS==='ios'?undefined:[{translateY:translate}],zIndex:moving?3:1}]}>
  <GroupedPressHighlight opacity={highlight} color={colors.modalCardPressed}/>
  {children}
 </Animated.View>;
}

/** The Foodnoms-style circles are actions, not nutrient color changes. */
function WidgetActionCircle({add}:{add:boolean}){
 const Icon=add?Plus:Minus;
 return <View pointerEvents="none" style={{width:22,height:22,borderRadius:11,
  alignItems:'center',justifyContent:'center',backgroundColor:add?colors.olive:colors.rose}}>
  <Icon size={15} strokeWidth={2.8} color="#FFFFFF"/>
 </View>;
}
const widgetRowHeight=managerMenuRow.minHeight;
// Exact section margins need iOS 26; older OS versions retain the established
// editor rather than hide its first/last rows under the unchanged modal chrome.
const supportsNativeWidgetList=Platform.OS==='ios'&&Number.parseInt(String(Platform.Version),10)>=26;
function WidgetLabel({metric}:{metric:WidgetMetric}){
 return <>
  <MetricGlyph metric={metric} badge size={32}/>
  <Text numberOfLines={1} style={{flex:1,minWidth:0,...managerMenuRow.label,color:colors.ink}}>
   {fullWidgetLabel(metric)}
  </Text>
 </>;
}
/** Only the minus hit target removes. The native List owns the reorder handle,
 * gesture, displacement and drag feedback. Ordinary remove taps share the
 * exact grouped full-row plane and press lifecycle, not a second reorder animation. */
function NativeActiveWidgetRow({metric,locked,canMoveUp,canMoveDown,onRemove,onMoveBy}:{
 metric:WidgetMetric;locked:boolean;canMoveUp:boolean;canMoveDown:boolean;
 onRemove:()=>void;onMoveBy:(direction:-1|1)=>void;
}){
 const {rest,pressed}=mattePaint('row','modal-card',false,'neutral','darken');
 const press=useMattePress(150,rest,pressed,'tap',false,!locked);
 const actions=[...(canMoveUp?[{name:'moveUp',label:'Move up'}]:[]),
  ...(canMoveDown?[{name:'moveDown',label:'Move down'}]:[])];
 return <View style={{width:'100%',minHeight:widgetRowHeight,flexDirection:'row',
  alignItems:'center',paddingHorizontal:managerMenuRow.horizontalInset,gap:managerMenuRow.contentGap}}>
  {!locked&&<>
   <GroupedPressHighlight opacity={press.tone} color={pressed}/>
   <Pressable accessibilityRole="button" accessibilityLabel={'Remove '+fullWidgetLabel(metric)}
    onPressIn={press.trigger} onPressOut={press.release} onTouchCancel={press.cancel}
    onPress={()=>press.runAction(onRemove)} style={actionHit}>
    <WidgetActionCircle add={false}/>
   </Pressable>
  </>}
  <View accessible accessibilityLabel={fullWidgetLabel(metric)+(locked?', pinned':'')}
   accessibilityActions={actions}
   onAccessibilityAction={event=>{
    if(event.nativeEvent.actionName==='moveUp'&&canMoveUp)onMoveBy(-1);
    if(event.nativeEvent.actionName==='moveDown'&&canMoveDown)onMoveBy(1);
   }}
   style={{flex:1,minWidth:0,flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
   <WidgetLabel metric={metric}/>
  </View>
 </View>;
}
function NativeAvailableWidgetRow({metric,onAdd}:{metric:WidgetMetric;onAdd:()=>void}){
 return <MatteAction grouped immediate kind="row" surface="modal-card" feedback="darken"
  label={'Add '+fullWidgetLabel(metric)} onPress={onAdd}
  style={{width:'100%',minHeight:widgetRowHeight,flexDirection:'row',alignItems:'center',
   paddingHorizontal:managerMenuRow.horizontalInset,gap:managerMenuRow.contentGap}}>
  <View style={actionHit}><WidgetActionCircle add/></View>
  <WidgetLabel metric={metric}/>
 </MatteAction>;
}
/** A single native editable List for BOTH WidgetManager consumers.
 * Non-iOS retains the existing compatibility renderer; no duplicate draft,
 * persistence, modal, or nested scrolling owner is introduced. */
function NativeWidgetList({geometry,active,locked,groups,onAdd,onRemove,onMove,onMoveBy,error}:{
 geometry:NativeFixedScrollBody;active:WidgetMetric[];locked:WidgetMetric[];groups:WidgetMetricGroup[];error:string;
 onAdd:(metric:WidgetMetric)=>void;onRemove:(metric:WidgetMetric)=>void;
 onMove:(snapshot:readonly WidgetMetric[],indices:number[],destination:number)=>void;
 onMoveBy:(metric:WidgetMetric,direction:-1|1)=>void;
}){
 const {isDark}=useAppearance();
 const movable=active.filter(metric=>!locked.includes(metric));
 const scrollGeometry=useScrollGeometryChange(event=>geometry.onScroll(event.contentOffsetY));
 const rowModifiers=[
  frame({minHeight:widgetRowHeight}),listRowInsets({top:0,bottom:0,leading:0,trailing:0}),
  listRowBackground(fixedModalCardFill),listRowSeparatorTint(colors.line),
  alignmentGuide('listRowSeparatorLeading',spacing.md)
 ];
 const sectionModifiers=[
  listSectionMargins({edges:'vertical',length:0}),
  listSectionMargins({edges:'horizontal',length:geometry.horizontalInset})
 ];
 // Real scrolling clearance rows avoid relying on a section's automatic
 // header margin to reserve the fixed overlaid chrome. They are invisible,
 // inaccessible, and outside the reorderable ForEach. The section gap
 // contributes to the same existing content inset, not additional padding.
 const clearanceSection=(height:number)=><Section modifiers={[listSectionMargins({edges:'all',length:0})]}>
  <HStack modifiers={[frame({height:Math.max(0,height-sectionStackGap)}),
   listRowInsets({top:0,bottom:0,leading:0,trailing:0}),
   listRowBackground('transparent'),listRowSeparator('hidden'),accessibilityHidden(true)]}>
   <Spacer/>
  </HStack>
 </Section>;
 const header=(label:string)=><RNHostView matchContents={{vertical:true}}>
  <View style={{width:'100%'}}>
   <ManagerSectionHeading label={label}/>
  </View>
 </RNHostView>;
 const activeRow=(metric:WidgetMetric,fixed:boolean,index:number)=><HStack key={metric} modifiers={rowModifiers}>
  <RNHostView matchContents={{vertical:true}}>
   <NativeActiveWidgetRow metric={metric} locked={fixed}
    canMoveUp={!fixed&&index>0} canMoveDown={!fixed&&index<movable.length-1}
    onRemove={()=>onRemove(metric)} onMoveBy={direction=>onMoveBy(metric,direction)}/>
  </RNHostView>
 </HStack>;
 return <Host style={{flex:1}} ignoreSafeArea="container" colorScheme={isDark?'dark':'light'}>
  <List modifiers={[listStyle('insetGrouped'),scrollContentBackground('hidden'),
   environment('editMode','active'),listSectionSpacing(sectionStackGap),
   scrollIndicators('hidden','vertical'),...(scrollGeometry?[scrollGeometry]:[])]}>
   {clearanceSection(geometry.topInset+spacing.xs)}
   {error?<Section modifiers={sectionModifiers}><HStack modifiers={rowModifiers}><RNHostView matchContents={{vertical:true}}>
    <Text accessibilityRole="alert" style={{color:colors.danger,padding:spacing.md,fontSize:13}}>{error}</Text>
   </RNHostView></HStack></Section>:null}
   <Section header={header('Active Metrics')} modifiers={sectionModifiers}>
    <>
     {locked.map(metric=>active.includes(metric)?activeRow(metric,true,-1):null)}
     <List.ForEach data={movable} keyExtractor={metric=>metric} recycling={false}
      onMove={(indices,destination)=>onMove(movable,indices,destination)}>
      {({item,index})=>activeRow(item,false,index)}
     </List.ForEach>
    </>
   </Section>
   {groups.map(group=><Section key={group.title} header={header(group.title)}
    modifiers={sectionModifiers}>
    {group.metrics.map(metric=><HStack key={metric} modifiers={rowModifiers}>
     <RNHostView matchContents={{vertical:true}}>
      <NativeAvailableWidgetRow metric={metric} onAdd={()=>onAdd(metric)}/>
     </RNHostView>
    </HStack>)}
   </Section>)}
   {clearanceSection(geometry.bottomInset)}
  </List>
 </Host>;
}

export function WidgetManager({kind,visible,onClose}:{kind:Kind;visible:boolean;onClose:()=>void}){
 const sheet=useFixedModalRetention(visible?kind:null);
 return sheet.value?<ManagerContents kind={sheet.value} visible={sheet.visible}
  onDismissComplete={sheet.onDismissComplete} onClose={onClose}/>:null;
}
function ManagerContents({kind,visible,onDismissComplete,onClose}:{
 kind:Kind;visible:boolean;onDismissComplete:()=>void;onClose:()=>void;
}){
 const {state,setGoalsWidgets,setInsightsWidgets}=useDemo();
 const action=useDurableAction();
 const [error,setError]=useState('');
 const [movingMetric,setMovingMetric]=useState<WidgetMetric|null>(null);
 const [active,setActive]=useState<WidgetMetric[]>(()=>kind==='goals'?
  normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric)));
 const locked:WidgetMetric[]=kind==='insights'?['streak','calories']:['calories'];
 const save=async()=>{
  if(action.isPending())return;
  setError('');
  try{await action.run(async()=>{
   if(kind==='goals')await setGoalsWidgets(normalizeGoalMetrics(active));
   else await setInsightsWidgets(normalizeInsightMetrics(active));
   showToast('success','Widgets saved');onClose();
  });}catch{setError('Could not save metrics. Please try again.');}
 };
 const reorder=(metric:WidgetMetric,direction:-1|1)=>{
  if(action.isPending())return;
  // iOS: deterministic React key reconciliation avoids combining native LayoutAnimation
  // with Animated row fill while the crash is being diagnosed on a physical device.
  // The moving row retains a brief localized highlight; non-iOS FLIP is unchanged.
  setMovingMetric(metric);
  setActive(old=>moveMetric(old,metric,direction,kind));
 };
 const remove=(metric:WidgetMetric)=>{
  if(action.isPending())return;
  if(locked.includes(metric))return;
  setMovingMetric(null);setActive(old=>old.filter(m=>m!==metric));
 };
 const add=(metric:WidgetMetric)=>{
  if(action.isPending())return;
  setMovingMetric(null);setActive(old=>kind==='goals'?
   normalizeGoalMetrics([...old,metric]):normalizeInsightMetrics([...old,metric]));
 };
 const moveNative=(snapshot:readonly WidgetMetric[],indices:number[],destination:number)=>{
  if(action.isPending())return;
  setActive(old=>reorderMovableWidgets(old,snapshot,indices,destination,kind));
 };
 const groups=sections.map(group=>({...group,metrics:group.metrics.filter(metric=>
  (kind==='insights'||isGoalMetric(metric))&&!active.includes(metric))
 })).filter(group=>group.metrics.length>0);
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} onClose={()=>{if(!action.isPending())onClose();}} onConfirm={save}
  dismissDisabled={action.pending} confirmDisabled={action.pending}
  dirty={active.join('|')!==(kind==='goals'?normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric))).join('|')}
  title={kind==='goals'?'Edit Goals':'Edit Insights'}
  nativeScrollBody={supportsNativeWidgetList?geometry=><NativeWidgetList geometry={geometry}
   active={active} locked={locked} groups={groups} error={error}
   onAdd={add} onRemove={remove} onMove={moveNative} onMoveBy={(metric,direction)=>{if(!action.isPending())setActive(old=>moveMetric(old,metric,direction,kind));}}/>:undefined}>
  <View style={{gap:spacing.md,paddingTop:spacing.xs}} pointerEvents={action.pending?'none':'auto'}>
   {error?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>:null}
   <View>
    <ManagerSectionHeading label="Active Metrics"/>
    <View style={{...fixedModalCardSurface,overflow:'hidden'}}>
     <View style={{paddingHorizontal:spacing.md}}>{active.map((metric,index)=>{
      const fixed=locked.includes(metric),first=index<=locked.length,last=index===active.length-1;
      return <ReorderRow key={metric} metric={metric} index={index} reordering={movingMetric!==null}
       moving={movingMetric===metric} style={{minHeight:62,flexDirection:'row',alignItems:'center',gap:spacing.xs,
       borderTopWidth:index>0?1:0,borderTopColor:colors.line}}>
       {fixed?<View style={{width:28,height:44,justifyContent:'center',alignItems:'center'}}>
        <LockKeyhole size={17} color={colors.muted}/>
       </View>:<FlatIconAction label={'Remove '+fullWidgetLabel(metric)}
        onPress={()=>remove(metric)}
        style={{...actionHit,borderRadius:10}}><Minus size={18} color={colors.danger}/></FlatIconAction>}
       <MetricGlyph metric={metric} badge size={32}/>
       <View style={{flex:1,minWidth:0,gap:2,paddingLeft:spacing.xs}}>
        <Text numberOfLines={1} style={{...managerMenuRow.label,color:colors.ink}}>{fullWidgetLabel(metric)}</Text>
        <Text numberOfLines={1} style={{fontSize:11.5,color:colors.muted}}>{metricCategory(metric)}</Text>
       </View>
       {!fixed&&<>
        <FlatIconAction label={'Move '+fullWidgetLabel(metric)+' up'}
         accessibilityState={{disabled:first}} disabled={first} onPress={()=>reorder(metric,-1)}
         style={{...actionHit,borderRadius:10}}><MoveUp size={19} color={colors.ink}/></FlatIconAction>
        <FlatIconAction label={'Move '+fullWidgetLabel(metric)+' down'}
         accessibilityState={{disabled:last}} disabled={last} onPress={()=>reorder(metric,1)}
         style={{...actionHit,borderRadius:10}}><MoveDown size={19} color={colors.ink}/></FlatIconAction>
       </>}
      </ReorderRow>;
     })}</View>
    </View>
   </View>
   {groups.map(group=>{
    return <View key={group.title}>
     <ManagerSectionHeading label={group.title}/>
     <View style={{...fixedModalCardSurface,overflow:'hidden'}}>
      <View style={{paddingHorizontal:spacing.md}}>
      {group.metrics.map((metric,index)=><MatteAction grouped kind="row" surface="modal-card" feedback="darken" key={metric}
       accessibilityRole="button" label={'Add '+fullWidgetLabel(metric)}
       onPress={()=>add(metric)}
       style={{...managerListRowStyle(index),paddingHorizontal:0}}>
       <View style={[actionHit,{width:28}]}><Plus size={18} color={colors.accent}/></View>
       <MetricGlyph metric={metric} size={32} badge/>
       <Text style={{...managerMenuRow.label,color:colors.ink,flex:1}}>{fullWidgetLabel(metric)}</Text>
      </MatteAction>)}
      </View>
     </View>
    </View>;
   })}
  </View>
 </FixedModal>;
}
