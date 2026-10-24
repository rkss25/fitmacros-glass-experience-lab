import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {LockKeyhole,Minus,MoveDown,MoveUp,Plus} from 'lucide-react-native';
import {CollapsibleContent,DisclosureChevron} from './Disclosure';
import {FixedModal} from './ModalPresentation';
import {useDemo} from '../data/demo';
import {nutrientKeys,type WidgetMetric} from '../domain/types';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {colors,spacing,fixedModalCardSurface} from './tokens';
import {pressFeedback} from './interactionMotion';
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
 return <Pressable accessibilityRole="button" accessibilityLabel={(expanded?'Collapse ':'Expand ')+label}
  accessibilityState={{expanded}} onPress={onToggle}
  style={({pressed})=>[{minHeight:46,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},pressFeedback(pressed,'row')]}>
  <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{label}</Text>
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
export function WidgetManager({kind,visible,onClose}:{kind:Kind;visible:boolean;onClose:()=>void}){
 return visible?<ManagerContents kind={kind} onClose={onClose}/>:null;
}
function ManagerContents({kind,onClose}:{kind:Kind;onClose:()=>void}){
 const {state,setGoalsWidgets,setInsightsWidgets}=useDemo();
 const [active,setActive]=useState<WidgetMetric[]>(()=>kind==='goals'?
  normalizeGoalMetrics(state.goalsWidgets):normalizeInsightMetrics(state.widgets.map(w=>w.metric)));
 const [expanded,setExpanded]=useState<Record<string,boolean>>({'Active Metrics':true});
 const toggle=(label:string)=>setExpanded(old=>({...old,[label]:!old[label]}));
 const locked:WidgetMetric[]=kind==='insights'?['streak','calories']:['calories'];
 const save=()=>{
  if(kind==='goals')setGoalsWidgets(normalizeGoalMetrics(active));
  else setInsightsWidgets(normalizeInsightMetrics(active));
  onClose();
 };
 const groups=sections.map(group=>({...group,metrics:group.metrics.filter(metric=>
  (kind==='insights'||isGoalMetric(metric))&&!active.includes(metric))
 })).filter(group=>group.metrics.length>0);
 return <FixedModal visible onClose={onClose} onConfirm={save}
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
      return <View key={metric} style={{minHeight:62,flexDirection:'row',alignItems:'center',gap:spacing.xs,
       borderTopWidth:index>0?1:0,borderTopColor:colors.line}}>
       {fixed?<View style={{width:28,height:44,justifyContent:'center',alignItems:'center'}}>
        <LockKeyhole size={17} color={colors.muted}/>
       </View>:<Pressable accessibilityRole="button" accessibilityLabel={'Remove '+fullWidgetLabel(metric)}
        onPress={()=>setActive(old=>old.filter(m=>m!==metric))}
        style={({pressed})=>[actionHit,{width:28},pressFeedback(pressed,'icon')]}><Minus size={18} color={colors.danger}/></Pressable>}
       <MetricGlyph metric={metric} badge size={32}/>
       <View style={{flex:1,minWidth:0,gap:2,paddingLeft:spacing.xs}}>
        <Text numberOfLines={1} style={{fontSize:14.5,fontWeight:'600',color:colors.ink}}>{fullWidgetLabel(metric)}</Text>
        <Text numberOfLines={1} style={{fontSize:11.5,color:colors.muted}}>{metricCategory(metric)}</Text>
       </View>
       {!fixed&&<>
        <Pressable accessibilityRole="button" accessibilityLabel={'Move '+fullWidgetLabel(metric)+' up'}
         accessibilityState={{disabled:first}} disabled={first} onPress={()=>setActive(old=>moveMetric(old,metric,-1,kind))}
         style={({pressed})=>[actionHit,pressFeedback(pressed,'icon'),first&&{opacity:.28}]}><MoveUp size={19} color={colors.ink}/></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={'Move '+fullWidgetLabel(metric)+' down'}
         accessibilityState={{disabled:last}} disabled={last} onPress={()=>setActive(old=>moveMetric(old,metric,1,kind))}
         style={({pressed})=>[actionHit,pressFeedback(pressed,'icon'),last&&{opacity:.28}]}><MoveDown size={19} color={colors.ink}/></Pressable>
       </>}
      </View>;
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
      {group.metrics.map((metric,index)=><Pressable key={metric}
       accessibilityRole="button" accessibilityLabel={'Add '+fullWidgetLabel(metric)}
       onPress={()=>setActive(old=>kind==='goals'?
        normalizeGoalMetrics([...old,metric]):normalizeInsightMetrics([...old,metric]))}
       style={({pressed})=>[{minHeight:54,flexDirection:'row',alignItems:'center',gap:spacing.sm,borderTopWidth:index?1:0,borderTopColor:colors.line},pressFeedback(pressed,'row')]}>
       <View style={[actionHit,{width:28}]}><Plus size={18} color={colors.accent}/></View>
       <MetricGlyph metric={metric} size={32} badge/>
       <Text style={{fontSize:14.5,fontWeight:'500',color:colors.ink,flex:1}}>{fullWidgetLabel(metric)}</Text>
      </Pressable>)}
      </View></CollapsibleContent>
      <CollapsibleContent expanded={!open}><Summary metrics={group.metrics}/></CollapsibleContent>
     </View>
    </View>;
   })}
  </View>
 </FixedModal>;
}
