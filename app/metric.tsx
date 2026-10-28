import {useAppearance} from '../src/ui/appearance';
import React,{useEffect,useMemo,useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Animated,Platform,Pressable,Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {dateKey} from '../src/domain/logic';
import {nutrientDisplayLabel} from '../src/domain/nutrientLabels';
import {nutrientKeys,type NutrientKey,type WidgetMetric} from '../src/domain/types';
import {Shell} from '../src/ui/Shell';
import {SlidingSelectionFill} from '../src/ui/GlassSurface';
import {NativeScrubTabs} from '../src/ui/NativeScrubTabs';
import {PageHeader} from '../src/ui/PageHeader';
import {dailyGoal,displayNumber,metricDaily,metricUnit,shiftDate} from '../src/ui/metricMath';
import {MetricGlyph} from '../src/ui/MetricGlyph';
import {cardFill,flatTrackFill,colors,metricColor,spacing,radii,typography} from '../src/ui/tokens';
import {TrendChart} from '../src/ui/TrendChart';
import {PeriodNavPill} from '../src/ui/PeriodNavPill';
import {periodRangeLabel,shiftPeriodAnchor} from '../src/ui/periodNavigation';
import {chartIntervals,entriesInRange,foodContributors,macroDistribution,
 macroStacksForIntervals,type Period} from '../src/ui/widgetMath';

const validMetrics:Set<string>=new Set(['weight','entries','streak','combined_macros',...nutrientKeys]);
const horizons:Period[]=['Weekly','Monthly','Yearly'];
function ContributorsCard({entries,metric}:{entries:ReturnType<typeof entriesInRange>;metric:NutrientKey}){
 const [expanded,setExpanded]=useState(false);
 const rows=foodContributors(entries,metric,5);
 const displayed=expanded?rows.all:rows.top;
 const formatRow=(row:typeof rows.all[number],i:number)=><View key={row.id}
  style={{flexDirection:'row',gap:spacing.sm,alignItems:'center',minHeight:43,
   borderTopWidth:1,borderTopColor:colors.line}}>
  <Text numberOfLines={2} style={{flex:1,fontSize:typography.secondary,color:colors.ink}}>{i+1}. {row.name}</Text>
  <Text style={{width:74,textAlign:'right',fontSize:typography.data,color:colors.ink,fontVariant:['tabular-nums']}}>
   {displayNumber(row.amount)} {metricUnit(metric)}
  </Text>
  <Text style={{width:49,textAlign:'right',fontSize:typography.data,color:colors.muted,fontVariant:['tabular-nums']}}>
   {row.percent.toFixed(1)}%
  </Text>
 </View>;
 return <View style={{backgroundColor:cardFill,borderRadius:radii.panel,padding:spacing.base,gap:spacing.sm}}>
  <Text style={{fontSize:typography.emphasis,fontWeight:'600',color:colors.ink}}>Food Contributors</Text>
  <View style={{flexDirection:'row',gap:spacing.sm,paddingBottom:spacing.xs}}>
   <Text style={{flex:1,fontSize:typography.micro,color:colors.muted}}>Food</Text>
   <Text style={{width:74,textAlign:'right',fontSize:typography.micro,color:colors.muted}}>Consumed</Text>
   <Text style={{width:49,textAlign:'right',fontSize:typography.micro,color:colors.muted}}>Share</Text>
  </View>
  {displayed.map(formatRow)}
  {!expanded&&rows.others&&<View testID="contributors-others" style={{minHeight:43,flexDirection:'row',
   alignItems:'center',gap:spacing.sm,borderTopWidth:1,borderTopColor:colors.line}}>
   <Text style={{flex:1,fontSize:typography.secondary,fontWeight:'600',color:colors.ink}}>Others</Text>
   <Text style={{width:74,textAlign:'right',fontSize:typography.data,color:colors.ink}}>
    {displayNumber(rows.others.amount)} {metricUnit(metric)}
   </Text>
   <Text style={{width:49,textAlign:'right',fontSize:typography.data,color:colors.muted}}>
    {rows.others.percent.toFixed(1)}%
   </Text>
  </View>}
  {rows.all.length>5&&<Pressable testID="contributors-view-toggle" accessibilityRole="button"
   accessibilityLabel={expanded?'View Less contributors':'View All contributors'}
   onPress={()=>setExpanded(v=>!v)} style={{minHeight:44,alignSelf:'flex-end',
    justifyContent:'center',paddingHorizontal:7}}>
   <Text style={{fontSize:typography.secondary,color:colors.accent,fontWeight:'400'}}>
    {expanded?'View Less':'View All'}
   </Text>
  </Pressable>}
  {rows.all.length===0&&<Text style={{fontSize:typography.caption,color:colors.muted}}>
   No reported food contributions in this period.
  </Text>}
 </View>;
}
/** Period tabs keep only their existing persistent selection and glide. */
function PeriodTab({name,selected,onPress}:{name:Period;selected:boolean;onPress:()=>void}){
 return <Pressable accessibilityRole="button" accessibilityLabel={name+' view'}
  accessibilityState={{selected}} onPress={onPress}
  style={{flex:1,minHeight:41,alignItems:'center',justifyContent:'center'}}>
  <Text style={{fontSize:typography.caption,fontWeight:selected?'600':'500',color:colors.ink}}>{name}</Text>
 </Pressable>;
}
export default function MetricDetail(){
 useAppearance();
 const router=useRouter(),{state}=useDemo();
 const {metric,day}=useLocalSearchParams<{metric?:WidgetMetric;day?:string}>();
 const metricKey:WidgetMetric=metric&&validMetrics.has(metric)?metric:'calories';
 const today=dateKey(),anchor=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&day<=today?day:today;
 const [period,setPeriod]=useState<Period>('Weekly');
 const [viewAnchor,setViewAnchor]=useState(anchor);
 const [selectedIndex,setSelectedIndex]=useState<number|null>(null);
 const [pillWidth,setPillWidth]=useState(0);
 const [slide]=useState(()=>new Animated.Value(0));
 const [indicatorMoving,setIndicatorMoving]=useState(false);
  useEffect(()=>{
  // The iOS native selector owns its own UI-thread motion.
  if(Platform.OS==='ios')return;
  Animated.spring(slide,{toValue:horizons.indexOf(period),useNativeDriver:true,
   friction:10,tension:95}).start(({finished})=>{if(finished)setIndicatorMoving(false);});
 },[period,slide]);
 const intervals=useMemo(()=>chartIntervals(viewAnchor,period),[viewAnchor,period]);
 const points=useMemo(()=>intervals.map(interval=>{
  const end=interval.end>today?today:interval.end;
  if(interval.start>today)return {...interval,value:0,known:false,partial:false,label:interval.label};
  if(interval.start===interval.end){
   return {...interval,...metricDaily(state.entries,metricKey,interval.start,state.profile.weightKg)};
  }
  const days=Math.max(1,Math.round((Date.parse(end+'T00:00:00Z')-
   Date.parse(interval.start+'T00:00:00Z'))/86400000)+1);
  const results=Array.from({length:days},(_,i)=>metricDaily(state.entries,metricKey,
   shiftDate(interval.start,i),state.profile.weightKg));
  const known=results.filter(x=>x.known);
  return {...interval,value:known.length?known.reduce((sum,p)=>sum+p.value,0)/known.length:0,
   known:known.length>0,partial:results.some(p=>p.partial)};
 }),[intervals,metricKey,state.entries,state.profile.weightKg,today]);
 const valid=points.filter(x=>x.known);
 const avg=valid.length?valid.reduce((sum,p)=>sum+p.value,0)/valid.length:null;
 const latest=points.findLastIndex(point=>point.known);
 const activeIndex=selectedIndex!==null&&points[selectedIndex]?.known?selectedIndex:latest;
 const selectedPoint=activeIndex>=0?points[activeIndex]:null;
 const chosen=activeIndex>=0?intervals[activeIndex]:null;
 const first=chosen?.start??intervals[0]?.start??anchor;
 const last=chosen?.end??intervals[intervals.length-1]?.end??anchor;
 const intervalEntries=useMemo(()=>entriesInRange(state.entries,first,last>today?today:last),
  [state.entries,first,last,today]);
 // The target is period context, not a property of whichever bar was last tapped.
 const target=dailyGoal(state.targets,metricKey,viewAnchor);
 const canTrend=metricKey!=='weight';
 const isNutrient=nutrientKeys.includes(metricKey as NutrientKey);
 const longName=nutrientDisplayLabel(metricKey,'full');
 const segmentWidth=Math.max(0,(pillWidth-8)/3);
 const combo=macroDistribution(intervalEntries);
 const nextAnchor=shiftPeriodAnchor(viewAnchor,period,1);
 const canNext=nextAnchor<=today;
 const navigatePeriod=(direction:-1|1)=>{
  if(direction===1&&!canNext)return;
  setViewAnchor(previous=>shiftPeriodAnchor(previous,period,direction));
  setSelectedIndex(null);
 };
 const macroSeries=useMemo(()=>macroStacksForIntervals(state.entries,intervals),
  [state.entries,intervals]);
 const selectedLabel=chosen?(period==='Yearly'?new Date(chosen.start+'T12:00:00Z')
  .toLocaleDateString(undefined,{month:'long',year:'numeric',timeZone:'UTC'}):
  new Date(chosen.start+'T12:00:00Z').toLocaleDateString(undefined,{
   weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})):'No reported interval';
 const averageValue=metricKey==='streak'?
  metricDaily(state.entries,'streak',viewAnchor,state.profile.weightKg).value:avg;
 const selectedGoal=chosen?dailyGoal(state.targets,metricKey,chosen.end>today?today:chosen.end):null;
 return <Shell active="/metric" stickyHeader={progress=><PageHeader title={longName}
  onBack={()=>router.back()} backPreviewLabel="Insights" progress={progress}/>}>
  {Platform.OS==='ios'?
   <View testID="metric-period-tabs" style={{marginBottom:spacing.base}}>
    <NativeScrubTabs mode="period" height={49}
     items={horizons.map(name=>({key:name,label:name}))}
     selectedIndex={horizons.indexOf(period)}
     onSelect={index=>{
      const name=horizons[index];
      if(!name||period===name)return;
      setPeriod(name);setViewAnchor(anchor);setSelectedIndex(null);
     }}/>
   </View>:
   <View testID="metric-period-tabs" onLayout={e=>setPillWidth(e.nativeEvent.layout.width)}
   style={{height:49,borderRadius:25,padding:spacing.xs,marginBottom:spacing.base,
    backgroundColor:flatTrackFill,flexDirection:'row'}}>
   {segmentWidth>0&&<Animated.View pointerEvents="none" style={{position:'absolute',top:4,left:4,
    height:41,width:segmentWidth,borderRadius:22,
    transform:[{translateX:slide.interpolate({inputRange:[0,2],
     outputRange:[0,segmentWidth*2]})}]}}>
    <SlidingSelectionFill radius={22} moving={indicatorMoving} testID="period-active-selection"
     style={{flex:1,borderRadius:22}}/>
   </Animated.View>}
   {horizons.map(name=><PeriodTab key={name} name={name} selected={period===name}
    onPress={()=>{if(period!==name)setIndicatorMoving(true);setPeriod(name);
     setViewAnchor(anchor);setSelectedIndex(null);}}/>)}
  </View>}

  <View style={{backgroundColor:cardFill,borderRadius:radii.panel,padding:spacing.base,gap:spacing.md}}>
   <View style={{gap:5,minHeight:145}}>
    <Text style={{fontSize:typography.data,color:colors.muted}}>
     {metricKey==='streak'?'Current Streak':canTrend?'Average per Day':'Current Profile Value'}
    </Text>
    <View style={{flexDirection:'row',alignItems:'center',flexWrap:'wrap',columnGap:spacing.sm,rowGap:spacing.xs,minHeight:44}}>
     <MetricGlyph metric={metricKey} size={35} badge/>
     <Text testID="insights-average-value" style={{fontSize:typography.metric,fontWeight:'600',
      color:colors.ink,fontVariant:['tabular-nums']}}>{displayNumber(averageValue)}</Text>
     {target!==null&&<Text testID="insights-relevant-target"
      style={{fontSize:typography.body,color:colors.muted}}> / {displayNumber(target)} {metricUnit(metricKey)}</Text>}
     {target===null&&<Text style={{fontSize:typography.caption,color:colors.muted}}>{metricUnit(metricKey)}</Text>}
     {target!==null&&averageValue!==null&&<Text testID="insights-average-difference"
      style={{fontSize:typography.caption,color:colors.muted}}>
      ({averageValue-target>0?'+':''}{displayNumber(averageValue-target)})
     </Text>}
    </View>
    <View testID="insights-selected-row" style={{paddingLeft:43,minHeight:74,gap:3}}>
     <Text style={{fontSize:typography.caption,color:colors.muted}}>Selected:</Text>
     <Text testID="insights-selected-date" style={{fontSize:typography.secondary,fontWeight:'500',
      color:colors.ink}}>{selectedLabel}</Text>
     <View testID="insights-selected-value" style={{flexDirection:'row',alignItems:'baseline',
      flexWrap:'wrap',columnGap:5,minHeight:27}}>
      <Text style={{fontSize:typography.section,fontWeight:'600',color:colors.ink,fontVariant:['tabular-nums']}}>
       {selectedPoint?.known?displayNumber(selectedPoint.value):'—'}
      </Text>
      {selectedGoal!=null&&<Text style={{fontSize:typography.secondary,fontWeight:'400',color:colors.muted,
       fontVariant:['tabular-nums']}}> / {displayNumber(selectedGoal)}</Text>}
      <Text style={{fontSize:typography.caption,fontWeight:'400',color:colors.muted}}>
       {period==='Yearly'?'avg. '+metricUnit(metricKey)+' daily':metricUnit(metricKey)}
      </Text>
     </View>
    </View>
   </View>
   {canTrend?<View style={{gap:spacing.sm}}>
    <TrendChart points={metricKey==='combined_macros'?
      macroSeries.map(row=>({label:row.label,value:row.total,known:row.known,partial:row.partial})):
      points.map(p=>({label:p.label,value:p.value,known:p.known,partial:p.partial}))}
     color={metricColor(metricKey)} target={target} period={period}
     stacks={metricKey==='combined_macros'?macroSeries.map(row=>row.parts):undefined}
     height={228} selectedIndex={activeIndex}
     onSelect={i=>{if(points[i]?.known)setSelectedIndex(i);}} unit={metricUnit(metricKey)}/>
   </View>:<View style={{height:228,justifyContent:'center'}}>
    <Text style={{fontSize:typography.caption,color:colors.muted}}>No historical measurements</Text>
   </View>}
  </View>
  {canTrend&&<View style={{marginTop:spacing.sm}}><PeriodNavPill
   testID="insights-period-navigation-pill"
   label={periodRangeLabel(viewAnchor,period)} onPrevious={()=>navigatePeriod(-1)}
   onNext={()=>navigatePeriod(1)} nextDisabled={!canNext}/></View>}
  <View style={{marginTop:spacing.base}}>
   {isNutrient?<ContributorsCard entries={intervalEntries} metric={metricKey as NutrientKey}/>:
    metricKey==='combined_macros'?<View style={{backgroundColor:cardFill,borderRadius:24,
     padding:spacing.base,gap:spacing.md}}>
     <Text style={{fontSize:typography.emphasis,fontWeight:'600',color:colors.ink}}>Macro distribution</Text>
     {(['Protein','Carbohydrates','Total Fat'] as const).map((label,i)=><View key={label}
      style={{flexDirection:'row',justifyContent:'space-between'}}>
      <Text style={{color:colors.muted}}>{label}</Text>
      <Text style={{color:colors.ink,fontWeight:'600'}}>{displayNumber(combo.percent[i])}%</Text>
     </View>)}
    </View>:<View style={{backgroundColor:cardFill,borderRadius:24,
     padding:spacing.base,gap:spacing.sm}}>
     <Text style={{fontSize:typography.emphasis,fontWeight:'600',color:colors.ink}}>
      {metricKey==='streak'?'Logging streak':'Metric details'}
     </Text>
     <Text style={{fontSize:typography.caption,lineHeight:20,color:colors.muted}}>
      {metricKey==='streak'?'Consecutive logging days':
       metricKey==='entries'?'Food log entries':'Measurements'}
     </Text>
    </View>}
  </View>
 </Shell>;
}
