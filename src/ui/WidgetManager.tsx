import React,{useMemo,useState} from 'react';
import {Animated,PanResponder,Pressable,Text,View} from 'react-native';
import {ChevronDown,ChevronUp,GripVertical,LockKeyhole,Minus,MoveDown,MoveUp,Plus} from 'lucide-react-native';
import {OverlaySheet} from './NutritionFacts';
import {useDemo} from '../data/demo';
import {nutrientKeys,type WidgetMetric} from '../domain/types';
import {widgetLabel} from '../domain/logic';
import {colors,spacing,radii} from './tokens';
import {MetricGlyph} from './MetricGlyph';
import {moveMetric,normalizeGoalMetrics,normalizeInsightMetrics,isGoalMetric} from './widgetPresets';
import {widgetGroupPreview} from './widgetGroupPreview';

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
 {title:'Core Nutrition',metrics:core},{title:'Carbs',metrics:carb},
 {title:'Fats',metrics:fat},{title:'Sugar',metrics:sugar},
 {title:'Vitamins',metrics:vitamins},{title:'Minerals',metrics:minerals},
 {title:'Other',metrics:extra}
];
const iconButton={width:36,height:44,alignItems:'center' as const,justifyContent:'center' as const};
function DragHandle({onDrop,label}:{onDrop:(delta:number)=>void;label:string}){
 const [offset]=useState(()=>new Animated.Value(0));
 const [dragging,setDragging]=useState(false);
 const responder=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dy)>7&&Math.abs(g.dy)>Math.abs(g.dx),
  onPanResponderGrant:()=>setDragging(true),
  onPanResponderMove:(_,g)=>offset.setValue(g.dy),
  onPanResponderRelease:(_,g)=>{
   setDragging(false);offset.setValue(0);
   const delta=Math.round(g.dy/54);if(delta)onDrop(delta);
  },
  onPanResponderTerminate:()=>{setDragging(false);offset.setValue(0)}
 }),[offset,onDrop]);
 return <Animated.View {...responder.panHandlers} accessibilityLabel={'Drag to reorder '+label}
  style={[iconButton,{zIndex:dragging?10:0,transform:[{translateY:offset}]}]}>
  <GripVertical size={19} color={dragging?colors.accent:colors.muted}/>
 </Animated.View>;
}
function SectionHeader({label,expanded,onToggle}:{label:string;expanded:boolean;onToggle:()=>void}){
 return <Pressable accessibilityRole="button" accessibilityLabel={(expanded?'Collapse ':'Expand ')+label}
  accessibilityState={{expanded}} onPress={onToggle}
  style={{minHeight:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm}}>
  <Text style={{fontSize:16,fontWeight:'600',color:colors.ink,flex:1}}>{label}</Text>
  {expanded?<ChevronUp size={20} color={colors.muted}/>:<ChevronDown size={20} color={colors.muted}/>}
 </Pressable>;
}
function GroupSummary({metrics,active}:{metrics:WidgetMetric[];active:WidgetMetric[]}){
 const summary=widgetGroupPreview(metrics,active);
 const preview=summary.names.map(widgetLabel).join(' · ')+(summary.overflow?' · …':'');
 return <View testID="widget-group-summary" style={{minHeight:69,paddingHorizontal:spacing.base,
  paddingVertical:spacing.md,gap:spacing.xs,justifyContent:'center'}}>
  <Text style={{fontSize:12,color:colors.muted}}>
   {summary.activeCount} of {summary.totalCount} active
  </Text>
  <Text numberOfLines={1} style={{fontSize:13.5,color:colors.ink}}>
   {preview||'No metrics'}
  </Text>
 </View>;
}
export function WidgetManager({kind,visible,onClose}:{kind:Kind;visible:boolean;onClose:()=>void}){
 return visible?<ManagerContents kind={kind} onClose={onClose}/>:null;
}
function ManagerContents({kind,onClose}:{kind:Kind;onClose:()=>void}){
 const {state,setGoalsWidgets,setInsightsWidgets}=useDemo();
 const [active,setActive]=useState<WidgetMetric[]>(()=>kind==='goals'?
  normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric)));
 const [expanded,setExpanded]=useState<Record<string,boolean>>({'Active Metrics':true});
 const toggle=(label:string)=>setExpanded(prev=>({...prev,[label]:!prev[label]}));
 const locked:WidgetMetric[]=kind==='insights'?['streak','calories']:['calories'];
 const move=(metric:WidgetMetric,delta:number)=>setActive(old=>moveMetric(old,metric,delta,kind));
 const save=()=>{
  if(kind==='goals')setGoalsWidgets(normalizeGoalMetrics(active));
  else setInsightsWidgets(normalizeInsightMetrics(active));
  onClose();
 };
 const groups=sections.map(section=>({
  ...section,
  metrics:section.metrics.filter(metric=>kind==='insights'||isGoalMetric(metric))
 })).filter(section=>section.metrics.length>0);
 return <OverlaySheet visible onClose={onClose} onConfirm={save}
  title={kind==='goals'?'Edit Goals':'Edit Insights'}>
  <View style={{gap:spacing.md,paddingTop:spacing.sm}}>
   <View>
    <SectionHeader label="Active Metrics" expanded={expanded['Active Metrics']===true}
     onToggle={()=>toggle('Active Metrics')}/>
    <View style={{borderRadius:radii.card,backgroundColor:colors.paper,overflow:'hidden',
     paddingHorizontal:expanded['Active Metrics']===true?spacing.md:0}}>
     {expanded['Active Metrics']===true?active.map((metric,index)=>{
      const isLocked=locked.includes(metric),first=index<=locked.length,last=index===active.length-1;
      return <View key={metric} style={{minHeight:54,flexDirection:'row',alignItems:'center',
       borderTopWidth:index?1:0,borderTopColor:colors.line,gap:spacing.xs}}>
       {!isLocked&&<Pressable accessibilityRole="button" accessibilityLabel={'Remove '+widgetLabel(metric)}
        onPress={()=>setActive(old=>old.filter(m=>m!==metric))}
        style={[iconButton,{width:28}]}><Minus size={17} color={colors.danger}/></Pressable>}
       {isLocked?<LockKeyhole size={17} color={colors.muted}/>:<MetricGlyph metric={metric} size={17}/>}
       <Text numberOfLines={1} style={{flex:1,minWidth:0,fontSize:14.5,
        fontWeight:'500',color:colors.ink}}>{widgetLabel(metric)}</Text>
       {!isLocked&&<>
        <Pressable accessibilityRole="button" accessibilityLabel={'Move '+widgetLabel(metric)+' up'}
         disabled={first} onPress={()=>move(metric,-1)} style={[iconButton,{opacity:first?.3:1}]}>
         <MoveUp size={19} color={colors.ink}/>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={'Move '+widgetLabel(metric)+' down'}
         disabled={last} onPress={()=>move(metric,1)} style={[iconButton,{opacity:last?.3:1}]}>
         <MoveDown size={19} color={colors.ink}/>
        </Pressable>
        <DragHandle label={widgetLabel(metric)} onDrop={delta=>move(metric,delta)}/>
       </>}
      </View>;
     }):<GroupSummary metrics={active} active={active}/>}
    </View>
   </View>
   {groups.map(group=>{
    const open=expanded[group.title]===true;
    const available=group.metrics.filter(metric=>!active.includes(metric));
    return <View key={group.title}>
     <SectionHeader label={group.title} expanded={open} onToggle={()=>toggle(group.title)}/>
     <View style={{borderRadius:radii.card,backgroundColor:colors.paper,overflow:'hidden',
      paddingHorizontal:open?spacing.md:0}}>
      {open?(available.length?available.map((metric,index)=><Pressable key={metric}
       accessibilityRole="button" accessibilityLabel={'Add '+widgetLabel(metric)}
       onPress={()=>setActive(old=>kind==='goals'?
        normalizeGoalMetrics([...old,metric]):normalizeInsightMetrics([...old,metric]))}
       style={{minHeight:52,flexDirection:'row',alignItems:'center',gap:spacing.sm,
        borderTopWidth:index?1:0,borderTopColor:colors.line}}>
       <View style={[iconButton,{width:28}]}><Plus size={17} color={colors.accent}/></View>
       <MetricGlyph metric={metric} size={17}/>
       <Text style={{fontSize:14.5,fontWeight:'500',color:colors.ink,flex:1}}>
        {widgetLabel(metric)}
       </Text>
      </Pressable>):<Text style={{padding:spacing.base,fontSize:13,color:colors.muted}}>
       All metrics in this group are active
      </Text>):
       <GroupSummary metrics={group.metrics} active={active}/>}
     </View>
    </View>;
   })}
  </View>
 </OverlaySheet>;
}
