import React,{useEffect,useMemo,useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Animated,Platform,Pressable,Text,View} from 'react-native';
import {ArrowLeft,ChevronDown,ChevronUp} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,widgetLabel} from '../src/domain/logic';
import {nutrientKeys,type NutrientKey,type WidgetMetric} from '../src/domain/types';
import {Shell} from '../src/ui/Shell';
import {dailyGoal,displayNumber,metricDaily,metricUnit,shiftDate} from '../src/ui/metricMath';
import {MetricGlyph} from '../src/ui/MetricGlyph';
import {colors,metricColor,spacing} from '../src/ui/tokens';
import {TrendChart} from '../src/ui/TrendChart';
import {chartIntervals,entriesInRange,foodContributors,macroDistribution,macroStacksForIntervals,type Period} from '../src/ui/widgetMath';

const validMetrics:Set<string>=new Set(['weight','entries','streak','combined_macros',...nutrientKeys]);
const horizons:Period[]=['Weekly','Monthly','Yearly'];
function ContributorsCard({entries,metric}:{entries:ReturnType<typeof entriesInRange>;metric:NutrientKey}){
 const [all,setAll]=useState(false);
 const rows=foodContributors(entries,metric);
 const shown=all?rows.all:rows.top;
 return <View style={{backgroundColor:colors.paper,borderRadius:24,padding:spacing.base,gap:spacing.md}}>
  <View style={{gap:3}}>
   <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Food Contributors</Text>

  </View>
  <View style={{flexDirection:'row',gap:spacing.sm,paddingBottom:spacing.xs}}>
   <Text style={{flex:1,fontSize:11,color:colors.muted}}>Food</Text>
   <Text style={{width:74,textAlign:'right',fontSize:11,color:colors.muted}}>Consumed</Text>
   <Text style={{width:49,textAlign:'right',fontSize:11,color:colors.muted}}>Share</Text>
  </View>
  {shown.map((row,i)=><View key={row.id} style={{flexDirection:'row',gap:spacing.sm,alignItems:'center',
   minHeight:43,borderTopWidth:1,borderTopColor:colors.line}}>
   <Text numberOfLines={2} style={{flex:1,fontSize:13.5,color:colors.ink}}>{i+1}. {row.name}</Text>
   <Text style={{width:74,textAlign:'right',fontSize:12,color:colors.ink,fontVariant:['tabular-nums']}}>
    {displayNumber(row.amount)} {metricUnit(metric)}
   </Text>
   <Text style={{width:49,textAlign:'right',fontSize:12,color:colors.muted,fontVariant:['tabular-nums']}}>
    {displayNumber(row.percent)}%
   </Text>
  </View>)}
  {!all&&rows.others&&<Pressable accessibilityRole="button" accessibilityLabel="View all food contributors"
   onPress={()=>setAll(true)} style={{minHeight:48,flexDirection:'row',alignItems:'center',gap:spacing.sm,
    borderTopWidth:1,borderTopColor:colors.line}}>
   <Text style={{flex:1,fontSize:13.5,fontWeight:'600',color:colors.ink}}>Others</Text>
   <Text style={{width:74,textAlign:'right',fontSize:12,color:colors.ink}}>
    {displayNumber(rows.others.amount)} {metricUnit(metric)}
   </Text>
   <Text style={{width:49,textAlign:'right',fontSize:12,color:colors.muted}}>
    {displayNumber(rows.others.percent)}%
   </Text>
  </Pressable>}
  {rows.all.length===0&&<Text style={{fontSize:13,color:colors.muted}}>No reported food contributions in this period.</Text>}
  {rows.all.length>10&&<Pressable accessibilityRole="button"
   accessibilityLabel={all?'Show top ten food contributors':'Show all food contributors'}
   onPress={()=>setAll(v=>!v)} style={{minHeight:44,alignSelf:'flex-end',
    flexDirection:'row',alignItems:'center',gap:5}}>
   <Text style={{fontSize:13,fontWeight:'600',color:colors.accent}}>{all?'Show top 10':'View all contributors'}</Text>
   {all?<ChevronUp size={16} color={colors.accent}/>:<ChevronDown size={16} color={colors.accent}/>}
  </Pressable>}
 </View>;
}
export default function MetricDetail(){
 const router=useRouter(),{state}=useDemo();
 const {metric,day}=useLocalSearchParams<{metric?:WidgetMetric;day?:string}>();
 const metricKey:WidgetMetric=metric&&validMetrics.has(metric)?metric:'calories';
 const today=dateKey(),anchor=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&day<=today?day:today;
 const [period,setPeriod]=useState<Period>('Weekly');
 const [selectedIndex,setSelectedIndex]=useState<number|null>(null);
 const [pillWidth,setPillWidth]=useState(0);
 const [slide]=useState(()=>new Animated.Value(0));
 const [expandedKey,setExpandedKey]=useState(0);
 useEffect(()=>{Animated.spring(slide,{toValue:horizons.indexOf(period),useNativeDriver:true,
  friction:10,tension:95}).start();},[period,slide]);
 const intervals=useMemo(()=>chartIntervals(anchor,period),[anchor,period]);
 const points=useMemo(()=>intervals.map(interval=>{
  const end=interval.end>today?today:interval.end;
  if(interval.start>today)return {...interval,value:0,known:false,partial:false,label:interval.label};
  if(interval.start===interval.end){
   return {...interval,...metricDaily(state.entries,metricKey,interval.start,state.profile.weightKg)};
  }
  const days=Math.max(1,Math.round((Date.parse(end+'T00:00:00Z')-Date.parse(interval.start+'T00:00:00Z'))/86400000)+1);
  const results=Array.from({length:days},(_,i)=>metricDaily(state.entries,metricKey,shiftDate(interval.start,i),state.profile.weightKg));
  const known=results.filter(x=>x.known);
  return {...interval,value:known.length?known.reduce((sum,p)=>sum+p.value,0)/known.length:0,
   known:known.length>0,partial:results.some(p=>p.partial)};
 }),[intervals,metricKey,state.entries,state.profile.weightKg,today]);
 const valid=points.filter(x=>x.known);
 const avg=valid.length?valid.reduce((sum,p)=>sum+p.value,0)/valid.length:null;
 const chosen=selectedIndex!==null?intervals[selectedIndex]:null;
 const first=chosen?.start??intervals[0]?.start??anchor;
 const last=chosen?.end??intervals[intervals.length-1]?.end??anchor;
 const intervalEntries=useMemo(()=>entriesInRange(state.entries,first,last>today?today:last),
  [state.entries,first,last,today]);
 const target=dailyGoal(state.targets,metricKey,anchor);
 const canTrend=metricKey!=='weight';
 const isNutrient=nutrientKeys.includes(metricKey as NutrientKey);
 const longName=widgetLabel(metricKey);
 const segmentWidth=Math.max(0,(pillWidth-8)/3);
 const selectedPoint=selectedIndex===null?null:points[selectedIndex];
 const combo=macroDistribution(intervalEntries);
 const macroSeries=useMemo(()=>macroStacksForIntervals(state.entries,intervals),
  [state.entries,intervals]);
 const chartMax=useMemo(()=>{
  const from=shiftDate(anchor,-365);
  const daily=new Map<string,number>();
  let highest=Math.max(1,target??0);
  for(const entry of state.entries){
   if(entry.date<from||entry.date>anchor)continue;
   let amount=0;
   if(metricKey==='combined_macros')amount=(entry.nutrients.protein??0)*4+
    (entry.nutrients.carbohydrates??0)*4+(entry.nutrients.total_fat??0)*9;
   else if(metricKey==='entries')amount=1;
   else if(nutrientKeys.includes(metricKey as NutrientKey))
    amount=entry.nutrients[metricKey as NutrientKey]??0;
   daily.set(entry.date,(daily.get(entry.date)??0)+amount);
  }
  for(const amount of daily.values())highest=Math.max(highest,amount);
  if(metricKey==='streak'){
   let run=0;
   for(let offset=364;offset>=0;offset--){
    const date=shiftDate(anchor,-offset);
    run=daily.has(date)?run+1:0;
    highest=Math.max(highest,run);
   }
  }
  return Math.ceil(highest*1.16);
 },[state.entries,metricKey,anchor,state.profile.weightKg,target]);
 return <Shell active="/metric">
  <View style={{flexDirection:'row',alignItems:'center',gap:spacing.md,marginBottom:spacing.base}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Back to previous screen" onPress={()=>router.back()}
    style={{width:44,height:44,borderRadius:22,backgroundColor:colors.paper,alignItems:'center',justifyContent:'center'}}>
    <ArrowLeft size={22} color={colors.ink}/>
   </Pressable>
   <Text style={{fontSize:23,fontWeight:'600',color:colors.ink,flex:1}}>{longName}</Text>
  </View>
  <View onLayout={e=>setPillWidth(e.nativeEvent.layout.width)}
   style={{height:49,borderRadius:25,backgroundColor:'rgba(255,255,255,.78)',
    padding:4,marginBottom:spacing.base,overflow:'hidden',flexDirection:'row',
    ...(Platform.OS==='web'?{backdropFilter:'blur(18px)',WebkitBackdropFilter:'blur(18px)'}:{})}}>
   {segmentWidth>0&&<Animated.View pointerEvents="none" style={{position:'absolute',top:4,left:4,
    height:41,width:segmentWidth,borderRadius:22,backgroundColor:'rgba(218,223,230,.85)',
    transform:[{translateX:slide.interpolate({inputRange:[0,2],outputRange:[0,segmentWidth*2]})}]}}/>}
   {horizons.map(name=><Pressable key={name} accessibilityRole="button" accessibilityLabel={name+' view'}
    accessibilityState={{selected:period===name}} onPress={()=>{setPeriod(name);setSelectedIndex(null);setExpandedKey(v=>v+1)}}
    style={{flex:1,minHeight:41,alignItems:'center',justifyContent:'center'}}>
    <Text style={{fontSize:13,fontWeight:period===name?'600':'500',color:colors.ink}}>{name}</Text>
   </Pressable>)}
  </View>
  <View style={{backgroundColor:colors.paper,borderRadius:24,padding:spacing.base,gap:spacing.md}}>
   <View style={{flexDirection:'row',gap:spacing.md,alignItems:'center'}}>
    <MetricGlyph metric={metricKey} size={35} badge/>
    <View style={{gap:3}}>
     <Text style={{fontSize:12,color:colors.muted}}>{metricKey==='streak'?'Current streak':canTrend?'Average per day':'Current profile value'}</Text>
     <Text style={{fontSize:27,fontWeight:'600',color:colors.ink}}>
      {displayNumber(metricKey==='streak'?metricDaily(state.entries,'streak',anchor,state.profile.weightKg).value:avg)} <Text style={{fontSize:13,color:colors.muted}}>{metricUnit(metricKey)}</Text>
     </Text>
    </View>
   </View>

   {canTrend?<View style={{height:270,gap:spacing.sm}}>
    <TrendChart points={metricKey==='combined_macros'?
      macroSeries.map(row=>({label:row.label,value:row.total,known:row.known,partial:row.partial})):
      points.map(p=>({label:p.label,value:p.value,known:p.known,partial:p.partial}))}
     color={metricColor(metricKey)} target={target} scaleMax={chartMax}
     stacks={metricKey==='combined_macros'?macroSeries.map(row=>row.parts):undefined}
     height={228} selectedIndex={selectedIndex??-1}
     onSelect={i=>{setSelectedIndex(i);setExpandedKey(v=>v+1);}} unit={metricUnit(metricKey)}/>
    <View style={{height:27,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
     <Text numberOfLines={1} style={{color:colors.muted,fontSize:12,flex:1}}>
      {chosen?chosen.start+' – '+chosen.end:period}
     </Text>
     <Text numberOfLines={1} style={{color:colors.ink,fontSize:13,fontWeight:'600'}}>
      {selectedPoint?(selectedPoint.known?displayNumber(selectedPoint.value)+' '+metricUnit(metricKey):'—'):''}
     </Text>
    </View>
   </View>:<View style={{height:270,justifyContent:'center'}}>
    <Text style={{fontSize:13,color:colors.muted}}>No historical measurements</Text>
   </View>}
  </View>
  <View key={expandedKey} style={{marginTop:spacing.base}}>
   {isNutrient?<ContributorsCard entries={intervalEntries} metric={metricKey as NutrientKey}/>:
    metricKey==='combined_macros'?<View style={{backgroundColor:colors.paper,borderRadius:24,
     padding:spacing.base,gap:spacing.md}}>
     <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Macro distribution</Text>
     {(['Protein','Carbs','Fats'] as const).map((label,i)=><View key={label} style={{flexDirection:'row',justifyContent:'space-between'}}>
      <Text style={{color:colors.muted}}>{label}</Text>
      <Text style={{color:colors.ink,fontWeight:'600'}}>{displayNumber(combo.percent[i])}%</Text>
     </View>)}
    </View>:<View style={{backgroundColor:colors.paper,borderRadius:24,padding:spacing.base,gap:spacing.sm}}>
     <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>
      {metricKey==='streak'?'Logging streak':'Metric details'}
     </Text>
     <Text style={{fontSize:13,lineHeight:20,color:colors.muted}}>
      {metricKey==='streak'?'Consecutive logging days':metricKey==='entries'?'Food log entries':'Measurements'}
     </Text>
    </View>}
  </View>
 </Shell>;
}
