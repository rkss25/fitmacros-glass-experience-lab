import React,{useMemo,useState} from 'react';
import {Animated,PanResponder,Pressable,Text,View} from 'react-native';
import {ChevronDown,ChevronUp,GripVertical,LockKeyhole,Minus,MoveDown,MoveUp,Plus} from 'lucide-react-native';
import {OverlaySheet} from './NutritionFacts';
import {useDemo,mandatoryGoals,normalizeWidgets} from '../data/demo';
import {nutrientKeys,type WidgetMetric} from '../domain/types';
import {widgetLabel} from '../domain/logic';
import {colors,spacing,radii} from './tokens';

type Kind='goals'|'insights';
type Section={title:string;metrics:WidgetMetric[]};
const isLocked=(metric:WidgetMetric)=>mandatoryGoals.includes(metric);
const core:WidgetMetric[]=['combined_macros','protein','water'];
const carb:WidgetMetric[]=['carbohydrates','fiber','net_carbs'];
const fat:WidgetMetric[]=['total_fat','saturated_fat','trans_fat','monounsaturated_fat','polyunsaturated_fat','cholesterol'];
const sugar:WidgetMetric[]=['total_sugars','added_sugars','sugar_alcohols'];
const vitamins:WidgetMetric[]=nutrientKeys.filter(k=>k.startsWith('vitamin_'));
const minerals:WidgetMetric[]=['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'];
const known=new Set<WidgetMetric>([...core,...carb,...fat,...sugar,...vitamins,...minerals,...mandatoryGoals]);
const extra:WidgetMetric[]=([...nutrientKeys,'weight','entries'] as WidgetMetric[]).filter(metric=>!known.has(metric));
const sections:Section[]=[
 {title:'Core Nutrition',metrics:core},{title:'Carbs',metrics:carb},
 {title:'Fats',metrics:fat},{title:'Sugar',metrics:sugar},
 {title:'Vitamins',metrics:vitamins},{title:'Minerals',metrics:minerals},
 {title:'Other',metrics:extra}
];
const iconButton={width:40,height:44,alignItems:'center' as const,justifyContent:'center' as const};
function DragHandle({onDrop,label}:{onDrop:(delta:number)=>void;label:string}){
 const [offset]=useState(()=>new Animated.Value(0));
 const [dragging,setDragging]=useState(false);
 const responder=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dy)>7&&Math.abs(g.dy)>Math.abs(g.dx),
  onPanResponderGrant:()=>setDragging(true),
  onPanResponderMove:(_,g)=>offset.setValue(g.dy),
  onPanResponderRelease:(_,g)=>{setDragging(false);offset.setValue(0);
   const delta=Math.round(g.dy/56);if(delta)onDrop(delta);},
  onPanResponderTerminate:()=>{setDragging(false);offset.setValue(0)}
 }),[offset,onDrop]);
 return <Animated.View {...responder.panHandlers}
  accessibilityLabel={'Drag to reorder '+label} style={[iconButton,
   {zIndex:dragging?10:0,transform:[{translateY:offset}]}]}>
  <GripVertical size={19} color={dragging?colors.accent:colors.muted}/>
 </Animated.View>;
}
function SectionHeader({label,expanded,onToggle}:{label:string;expanded:boolean;onToggle:()=>void}){
 return <Pressable accessibilityRole="button" accessibilityLabel={(expanded?'Collapse ':'Expand ')+label}
  accessibilityState={{expanded}} onPress={onToggle}
  style={{minHeight:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm}}>
  <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{label}</Text>
  {expanded?<ChevronUp size={20} color={colors.muted}/>:<ChevronDown size={20} color={colors.muted}/>}
 </Pressable>;
}
export function WidgetManager({kind,visible,onClose}:{kind:Kind;visible:boolean;onClose:()=>void}){
 return visible?<WidgetManagerContents kind={kind} onClose={onClose}/>:null;
}
function WidgetManagerContents({kind,onClose}:{kind:Kind;onClose:()=>void}){
 const {state,setGoalsWidgets,setInsightsWidgets}=useDemo();
 const [active,setActive]=useState<WidgetMetric[]>(()=>
  normalizeWidgets(kind==='goals'?state.goalsWidgets:state.widgets.map(w=>w.metric)));
 const [expanded,setExpanded]=useState<Record<string,boolean>>({'Active Metrics':true});
 const toggle=(label:string)=>setExpanded(s=>({...s,[label]:!s[label]}));
 const move=(metric:WidgetMetric,delta:number)=>{
  setActive(current=>{
   const from=current.indexOf(metric);
   if(from<2)return current;
   const to=Math.max(2,Math.min(current.length-1,from+delta));
   if(from===to)return current;
   const copy=[...current];copy.splice(from,1);copy.splice(to,0,metric);return copy;
  });
 };
 const save=()=>{
  const order=normalizeWidgets(active);
  if(kind==='goals')setGoalsWidgets(order);
  else setInsightsWidgets(order);
  onClose();
 };
 const groupList=sections.filter(group=>group.metrics.some(metric=>!active.includes(metric)));
 return <OverlaySheet visible onClose={onClose} onConfirm={save} title={kind==='goals'?'Edit Goals':'Edit Insights'}>
  <View style={{gap:spacing.md,paddingTop:spacing.sm}}>
   <View>
    <SectionHeader label="Active Metrics" expanded={expanded['Active Metrics']===true} onToggle={()=>toggle('Active Metrics')}/>
    {expanded['Active Metrics']===true&&<View style={{borderRadius:radii.card,backgroundColor:colors.paper,overflow:'hidden',paddingHorizontal:spacing.md}}>
     {active.map((metric,index)=>{
      const locked=isLocked(metric),first=metric===active[2],last=index===active.length-1;
      return <View key={metric} style={{minHeight:58,flexDirection:'row',alignItems:'center',
       borderTopWidth:index?1:0,borderTopColor:colors.line,gap:spacing.xs}}>
       {locked?<View style={[iconButton,{width:28}]}>
        <LockKeyhole size={16} color={colors.muted}/>
       </View>:<Pressable accessibilityRole="button" accessibilityLabel={'Remove '+widgetLabel(metric)}
        onPress={()=>setActive(a=>a.filter(m=>m!==metric))}
        style={[iconButton,{width:28}]}>
        <Minus size={17} color={colors.danger}/>
       </Pressable>}
       <Text numberOfLines={1} style={{flex:1,minWidth:0,fontSize:14.5,fontWeight:'500',color:colors.ink}}>
        {widgetLabel(metric)}
       </Text>
       {!locked&&<>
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
     })}
    </View>}
   </View>
   {groupList.map(group=>{
    const choices=group.metrics.filter(metric=>!active.includes(metric));
    const open=expanded[group.title]===true;
    return <View key={group.title}>
     <SectionHeader label={group.title} expanded={open} onToggle={()=>toggle(group.title)}/>
     {open&&<View style={{borderRadius:radii.card,backgroundColor:colors.paper,overflow:'hidden',paddingHorizontal:spacing.md}}>
      {choices.map((metric,i)=><Pressable key={metric} accessibilityRole="button"
       accessibilityLabel={'Add '+widgetLabel(metric)}
       onPress={()=>setActive(a=>normalizeWidgets([...a,metric]))}
       style={{minHeight:54,flexDirection:'row',alignItems:'center',gap:spacing.xs,
        borderTopWidth:i?1:0,borderTopColor:colors.line}}>
       <View style={[iconButton,{width:28}]}><Plus size={17} color={colors.accent}/></View>
       <Text style={{fontSize:14.5,fontWeight:'500',color:colors.ink,flex:1}}>{widgetLabel(metric)}</Text>
      </Pressable>)}
     </View>}
    </View>;
   })}
  </View>
 </OverlaySheet>;
}
