import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Animated,Platform,Pressable,Text,View,type ViewStyle} from 'react-native';
import {Host,List,Section,HStack,Spacer,RNHostView} from '@expo/ui/swift-ui';
import {environment,listStyle,scrollContentBackground,listSectionSpacing,listSectionMargins,listRowInsets,listRowBackground,listRowSeparator,listRowSeparatorTint,alignmentGuide,frame,scrollIndicators,accessibilityHidden,useScrollGeometryChange} from '@expo/ui/swift-ui/modifiers';
import {useReducedMotion} from './motionPreference';
import {motion} from './interactionMotion';
import {LockKeyhole,Minus,MoveDown,MoveUp,Plus} from 'lucide-react-native';
import {CollapsibleContent,DisclosureChevron} from './Disclosure';
import {FixedModal,useFixedModalRetention,type NativeFixedScrollBody} from './ModalPresentation';
import {useDemo} from '../data/demo';
import {nutrientKeys,type WidgetMetric} from '../domain/types';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {colors,spacing,fixedModalCardFill,fixedModalCardSurface,sectionStackGap,mattePaint} from './tokens';
import {useMattePress} from './useMattePress';
import {useAppearance} from './appearance';
import {InsetPressHighlight,MatteAction} from './MatteAction';
import {sharedListRowStyle} from './SharedList';
import {FlatIconAction} from './FlatIconAction';
import {MetricGlyph} from './MetricGlyph';
import {moveMetric,reorderMovableWidgets,normalizeGoalMetrics,normalizeInsightMetrics,isGoalMetric} from './widgetPresets';
const fullWidgetLabel=(metric:WidgetMetric)=>nutrientDisplayLabel(metric,'full');


type Kind='goals'|'insights';
type Section={title:string;metrics:WidgetMetric[]};
const core:WidgetMetric[]=['combined_macros','protein','water'];
const carb:WidgetMetric[]=['carbohydrates','fiber','net_carbs'];
const fat:WidgetMetric[]=['total_fat','saturated_fat','trans_fat','monounsaturated_fat','polyunsaturated_fat','cholesterol'];
const sugar:WidgetMetric[]=['total_sugars','added_sugars','sugar_alcohols'];
const vitamins:WidgetMetric[]=nutrientKeys.filter(k=>k.startsWith('vitamin_'));
const minerals:WidgetMetric[]=['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'];
const classified=new Set<WidgetMetric>([...core,...carb,...fat,...sugar,...vitamins,...minerals,'streak','calories']);
const extra=([...nutrientKeys,'weight','entries'] as WidgetMetric[]).filter(m=>!classified.has(m));
const sections:Section[]=[
 {title:'Core Nutrition',metrics:core},{title:'Carbohydrates',metrics:carb},
 {title:'Fats',metrics:fat},{title:'Sugar',metrics:sugar},
 {title:'Vitamins',metrics:vitamins},{title:'Minerals',metrics:minerals},
 {title:'Other',metrics:extra}
];
const actionHit={width:44,height:44,justifyContent:'center' as const,alignItems:'center' as const};
function metricCategory(metric:WidgetMetric):string{
 if(metric==='streak')return 'Activity';
 if(metric==='calories')return 'Energy';
 if(metric==='water')return 'Hydration';
 const group=sections.find(s=>s.metrics.includes(metric));
 return group?.title??'Other';
}
function SectionHeader({label,expanded,onToggle}:{label:string;expanded:boolean;onToggle:()=>void}){
 return <Pressable accessibilityRole="button"
  accessibilityLabel={(expanded?'Collapse ':'Expand ')+label}
  accessibilityState={{expanded}} onPress={onToggle}
  style={{minHeight:46,flexDirection:'row',alignItems:'center',justifyContent:'space-between',
   ...(Platform.OS==='web'?({WebkitTapHighlightColor:'transparent'} as unknown as ViewStyle):{})}}>
  <Text style={{fontSize:16,fontWeight:'500',color:colors.ink}}>{label}</Text>
  <DisclosureChevron expanded={expanded}/>
 </Pressable>;
}
function Summary({metrics,active=false}:{metrics:WidgetMetric[];active?:boolean}){
 const displayed=metrics.slice(0,3).map(fullWidgetLabel).join(' · ')+(metrics.length>3?' · …':'');
 return <View testID="widget-group-summary" style={{padding:spacing.base,gap:spacing.xs,minHeight:67}}>
  <Text style={{fontSize:12,color:colors.muted}}>{metrics.length} {active?'widgets':'available'}</Text>
  <Text numberOfLines={1} style={{fontSize:13.5,color:colors.ink}}>{displayed}</Text>
 </View>;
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
 // Keep the rectangular row opaque and its separator straight. Round only the
 // temporary moving-row fill INSIDE it; the parent card owns outer corners.
 // The opaque base prevents labels showing through during FLIP transitions.
 return <Animated.View onLayout={e=>{measuredHeight.current=e.nativeEvent.layout.height;}}
  style={[style,{overflow:'hidden',backgroundColor:fixedModalCardFill,
  transform:Platform.OS==='ios'?undefined:[{translateY:translate}],zIndex:moving?3:1}]}>
  <InsetPressHighlight opacity={highlight} color={colors.modalCardPressed}/>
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
const widgetRowHeight=54;
// Exact section margins need iOS 26; older OS versions retain the established
// editor rather than hide its first/last rows under the unchanged modal chrome.
const supportsNativeWidgetList=Platform.OS==='ios'&&Number.parseInt(String(Platform.Version),10)>=26;
function WidgetLabel({metric}:{metric:WidgetMetric}){
 return <>
  <MetricGlyph metric={metric} badge size={32}/>
  <Text numberOfLines={1} style={{flex:1,minWidth:0,fontSize:14.5,fontWeight:'500',color:colors.ink}}>
   {fullWidgetLabel(metric)}
  </Text>
 </>;
}
/** Only the minus hit target removes. The native List owns the reorder handle,
 * gesture, displacement and drag feedback. Ordinary remove taps share the
 * exact menu inset plane and press lifecycle, not a second reorder animation. */
function NativeActiveWidgetRow({metric,locked,canMoveUp,canMoveDown,onRemove,onMoveBy}:{
 metric:WidgetMetric;locked:boolean;canMoveUp:boolean;canMoveDown:boolean;
 onRemove:()=>void;onMoveBy:(direction:-1|1)=>void;
}){
 const {rest,pressed}=mattePaint('row','modal-card',false,'neutral','darken');
 const press=useMattePress(150,rest,pressed,'tap',false,!locked);
 const actions=[...(canMoveUp?[{name:'moveUp',label:'Move up'}]:[]),
  ...(canMoveDown?[{name:'moveDown',label:'Move down'}]:[])];
 return <View style={{width:'100%',minHeight:widgetRowHeight,flexDirection:'row',
  alignItems:'center',paddingHorizontal:spacing.md,gap:spacing.sm}}>
  {!locked&&<>
   <InsetPressHighlight opacity={press.tone} color={pressed}/>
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
 return <MatteAction grouped insetPress immediate kind="row" surface="modal-card" feedback="darken"
  label={'Add '+fullWidgetLabel(metric)} onPress={onAdd}
  style={{width:'100%',minHeight:widgetRowHeight,flexDirection:'row',alignItems:'center',
   paddingHorizontal:spacing.md,gap:spacing.sm}}>
  <View style={actionHit}><WidgetActionCircle add/></View>
  <WidgetLabel metric={metric}/>
 </MatteAction>;
}
/** A single native editable List for BOTH WidgetManager consumers.
 * Non-iOS retains the existing compatibility renderer; no duplicate draft,
 * persistence, modal, or nested scrolling owner is introduced. */
function NativeWidgetList({geometry,active,locked,groups,expanded,toggle,onAdd,onRemove,onMove,onMoveBy}:{
 geometry:NativeFixedScrollBody;active:WidgetMetric[];locked:WidgetMetric[];groups:Section[];
 expanded:Record<string,boolean>;toggle:(label:string)=>void;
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
   <SectionHeader label={label} expanded={!!expanded[label]} onToggle={()=>toggle(label)}/>
  </View>
 </RNHostView>;
 const summary=(metrics:WidgetMetric[],isActive=false)=><HStack modifiers={rowModifiers}>
  <RNHostView matchContents={{vertical:true}}>
   <View style={{width:'100%'}}><Summary metrics={metrics} active={isActive}/></View>
  </RNHostView>
 </HStack>;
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
   scrollIndicators('hidden','vertical'),scrollGeometry]}>
   {clearanceSection(geometry.topInset+spacing.xs)}
   <Section header={header('Active Metrics')} modifiers={sectionModifiers}>
    {expanded['Active Metrics']?<>
     {locked.map(metric=>active.includes(metric)?activeRow(metric,true,-1):null)}
     <List.ForEach data={movable} keyExtractor={metric=>metric} recycling={false}
      onMove={(indices,destination)=>onMove(movable,indices,destination)}>
      {({item,index})=>activeRow(item,false,index)}
     </List.ForEach>
    </>:summary(active,true)}
   </Section>
   {groups.map(group=><Section key={group.title} header={header(group.title)}
    modifiers={sectionModifiers}>
    {expanded[group.title]?group.metrics.map(metric=><HStack key={metric} modifiers={rowModifiers}>
     <RNHostView matchContents={{vertical:true}}>
      <NativeAvailableWidgetRow metric={metric} onAdd={()=>onAdd(metric)}/>
     </RNHostView>
    </HStack>):summary(group.metrics)}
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
 const [movingMetric,setMovingMetric]=useState<WidgetMetric|null>(null);
 const [active,setActive]=useState<WidgetMetric[]>(()=>kind==='goals'?
  normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric)));
 // All widget groups start open; the user may collapse any group afterward.
 const [expanded,setExpanded]=useState<Record<string,boolean>>(
  ()=>Object.fromEntries(['Active Metrics',...sections.map(section=>section.title)].map(title=>[title,true]))
 );
 const toggle=(label:string)=>setExpanded(old=>({...old,[label]:!old[label]}));
 const locked:WidgetMetric[]=kind==='insights'?['streak','calories']:['calories'];
 const save=()=>{
  if(kind==='goals')setGoalsWidgets(normalizeGoalMetrics(active));
  else setInsightsWidgets(normalizeInsightMetrics(active));
  onClose();
 };
 const reorder=(metric:WidgetMetric,direction:-1|1)=>{
  // iOS: deterministic React key reconciliation avoids combining native LayoutAnimation
  // with Animated row fill while the crash is being diagnosed on a physical device.
  // The moving row retains a brief localized highlight; non-iOS FLIP is unchanged.
  setMovingMetric(metric);
  setActive(old=>moveMetric(old,metric,direction,kind));
 };
 const remove=(metric:WidgetMetric)=>{
  if(locked.includes(metric))return;
  setMovingMetric(null);setActive(old=>old.filter(m=>m!==metric));
 };
 const add=(metric:WidgetMetric)=>{
  setMovingMetric(null);setActive(old=>kind==='goals'?
   normalizeGoalMetrics([...old,metric]):normalizeInsightMetrics([...old,metric]));
 };
 const moveNative=(snapshot:readonly WidgetMetric[],indices:number[],destination:number)=>{
  setActive(old=>reorderMovableWidgets(old,snapshot,indices,destination,kind));
 };
 const groups=sections.map(group=>({...group,metrics:group.metrics.filter(metric=>
  (kind==='insights'||isGoalMetric(metric))&&!active.includes(metric))
 })).filter(group=>group.metrics.length>0);
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} onClose={onClose} onConfirm={save}
  dirty={active.join('|')!==(kind==='goals'?normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric))).join('|')}
  title={kind==='goals'?'Edit Goals':'Edit Insights'}
  nativeScrollBody={supportsNativeWidgetList?geometry=><NativeWidgetList geometry={geometry}
   active={active} locked={locked} groups={groups} expanded={expanded} toggle={toggle}
   onAdd={add} onRemove={remove} onMove={moveNative} onMoveBy={(metric,direction)=>setActive(old=>moveMetric(old,metric,direction,kind))}/>:undefined}>
  <View style={{gap:spacing.md,paddingTop:spacing.xs}}>
   <View>
    <SectionHeader label="Active Metrics" expanded={!!expanded['Active Metrics']}
     onToggle={()=>toggle('Active Metrics')}/>
    <View style={{...fixedModalCardSurface,overflow:'hidden'}}>
     <CollapsibleContent expanded={!!expanded['Active Metrics']}>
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
        <Text numberOfLines={1} style={{fontSize:14.5,fontWeight:'500',color:colors.ink}}>{fullWidgetLabel(metric)}</Text>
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
     })}</View></CollapsibleContent>
     <CollapsibleContent expanded={!expanded['Active Metrics']}><Summary metrics={active} active/></CollapsibleContent>
    </View>
   </View>
   {groups.map(group=>{
    const open=expanded[group.title]===true;
    return <View key={group.title}>
     <SectionHeader label={group.title} expanded={open} onToggle={()=>toggle(group.title)}/>
     <View style={{...fixedModalCardSurface,overflow:'hidden'}}>
      <CollapsibleContent expanded={open}><View style={{paddingHorizontal:spacing.md}}>
      {group.metrics.map((metric,index)=><MatteAction grouped insetPress kind="row" surface="modal-card" feedback="darken" key={metric}
       accessibilityRole="button" label={'Add '+fullWidgetLabel(metric)}
       onPress={()=>add(metric)}
       style={{...sharedListRowStyle(index),minHeight:54,paddingHorizontal:0,gap:spacing.sm}}>
       <View style={[actionHit,{width:28}]}><Plus size={18} color={colors.accent}/></View>
       <MetricGlyph metric={metric} size={32} badge/>
       <Text style={{fontSize:14.5,fontWeight:'500',color:colors.ink,flex:1}}>{fullWidgetLabel(metric)}</Text>
      </MatteAction>)}
      </View></CollapsibleContent>
      <CollapsibleContent expanded={!open}><Summary metrics={group.metrics}/></CollapsibleContent>
     </View>
    </View>;
   })}
  </View>
 </FixedModal>;
}
