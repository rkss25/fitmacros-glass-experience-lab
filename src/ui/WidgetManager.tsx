import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform,Pressable,Text,View,type ViewStyle} from 'react-native';
import {LockKeyhole,Minus,MoveDown,MoveUp,Plus} from 'lucide-react-native';
import {CollapsibleContent,DisclosureChevron} from './Disclosure';
import {FixedModal,useFixedModalRetention} from './ModalPresentation';
import {useDemo} from '../data/demo';
import {nutrientKeys,type WidgetMetric} from '../domain/types';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {colors,spacing,fixedModalCardFill,fixedModalCardSurface} from './tokens';
import {MatteAction} from './MatteAction';
import {sharedListRowStyle} from './SharedList';
import {FlatIconAction} from './FlatIconAction';
import {MetricGlyph} from './MetricGlyph';
import {moveMetric,normalizeGoalMetrics,normalizeInsightMetrics,isGoalMetric} from './widgetPresets';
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
const actionHit={width:35,height:44,justifyContent:'center' as const,alignItems:'center' as const};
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
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{
  AccessibilityInfo.isReduceMotionEnabled().then(setReduced).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduced);
  return ()=>sub.remove();
 },[]);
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
   Animated.timing(translate,{toValue:0,duration:270,useNativeDriver:true}).start();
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
 const fill=highlight.interpolate({inputRange:[0,1],outputRange:[fixedModalCardFill,colors.modalCardPressed]});
 return <Animated.View onLayout={e=>{measuredHeight.current=e.nativeEvent.layout.height;}}
  style={[style,{overflow:'hidden',backgroundColor:fixedModalCardFill,
  transform:Platform.OS==='ios'?undefined:[{translateY:translate}],zIndex:moving?3:1}]}>
  <Animated.View pointerEvents="none" style={{position:'absolute',top:1,left:0,right:0,bottom:0,
   borderRadius:12,backgroundColor:fill}}/>
  {children}
 </Animated.View>;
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
 const groups=sections.map(group=>({...group,metrics:group.metrics.filter(metric=>
  (kind==='insights'||isGoalMetric(metric))&&!active.includes(metric))
 })).filter(group=>group.metrics.length>0);
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} onClose={onClose} onConfirm={save}
  dirty={active.join('|')!==(kind==='goals'?normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric))).join('|')}
  title={kind==='goals'?'Edit Goals':'Edit Insights'}>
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
        onPress={()=>{setMovingMetric(null);setActive(old=>old.filter(m=>m!==metric));}}
        style={{...actionHit,width:28,borderRadius:10}}><Minus size={18} color={colors.danger}/></FlatIconAction>}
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
      {group.metrics.map((metric,index)=><MatteAction grouped kind="row" surface="modal-card" feedback="darken" key={metric}
       accessibilityRole="button" label={'Add '+fullWidgetLabel(metric)}
       onPress={()=>{setMovingMetric(null);setActive(old=>kind==='goals'?
        normalizeGoalMetrics([...old,metric]):normalizeInsightMetrics([...old,metric]));}}
       style={{...sharedListRowStyle(index,'compact'),minHeight:54,paddingHorizontal:0,gap:spacing.sm}}>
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
