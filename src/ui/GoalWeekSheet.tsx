import React,{useMemo,useState} from 'react';
import {Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../data/demo';
import {dateKey} from '../domain/logic';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import type {Meal,NutrientKey} from '../domain/types';
import {FixedModal,useFixedModalRetention} from './ModalPresentation';
import {dailyGoal,displayNumber,metricUnit,shiftDate} from './metricMath';
import {colors,mealColors,metricColor,radii,fixedModalCardSurface,typography,spacing} from './tokens';
import {startOfWeek} from './weekCalendar';
import {TrendChart} from './TrendChart';
import {MetricGlyph} from './MetricGlyph';
import {PeriodNavPill} from './PeriodNavPill';
import {periodRangeLabel} from './periodNavigation';

const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const mealPalette=MEALS.map(meal=>mealColors[meal]);
export function GoalWeekSheet({visible,onClose,metric,day}:{
 visible:boolean;onClose:()=>void;metric:NutrientKey|null;day:string;
}){
 const current=useMemo(()=>visible&&metric?{metric,day}:null,[visible,metric,day]);
 const sheet=useFixedModalRetention(current);
 if(!sheet.value)return null;
 return <GoalWeekContents key={sheet.value.metric+'-'+sheet.value.day}
  visible={sheet.visible} onDismissComplete={sheet.onDismissComplete}
  onClose={onClose} metric={sheet.value.metric} day={sheet.value.day}/>;
}
function GoalWeekContents({visible,onDismissComplete,onClose,metric,day}:{
 visible:boolean;onDismissComplete:()=>void;onClose:()=>void;metric:NutrientKey;day:string;
}){
 const {state}=useDemo(),{height}=useWindowDimensions();
 const today=dateKey();
 const latestReported=(anchor:string)=>{
  const start=startOfWeek(anchor);
  const candidates=Array.from({length:7},(_,i)=>shiftDate(start,i))
   .filter(date=>date<=today&&state.entries.some(e=>e.date===date&&e.nutrients[metric]!=null));
  return candidates.at(-1)??(anchor<=today?anchor:today);
 };
 const [selected,setSelected]=useState(()=>latestReported(day));
 const start=startOfWeek(selected),currentWeek=startOfWeek(today);
 const weekDays=Array.from({length:7},(_,i)=>shiftDate(start,i));
 const data=weekDays.map(date=>{
  const future=date>today;
  const entries=future?[]:state.entries.filter(e=>e.date===date);
  const parts=MEALS.map(meal=>{
   const mealEntries=entries.filter(e=>e.meal===meal);
   const valid=mealEntries.filter(e=>e.nutrients[metric]!=null);
   return {value:valid.reduce((sum,e)=>sum+(e.nutrients[metric]??0),0),
    reported:valid.length>0,partial:valid.length<mealEntries.length,
    entries:mealEntries.length};
  });
  const known=parts.some(part=>part.reported);
  return {date,parts,total:parts.reduce((sum,part)=>sum+part.value,0),future,known,
   partial:parts.some(part=>part.partial),hasEntries:entries.length>0};
 });
 const active=data.find(item=>item.date===selected)??data[0]!;
 const goal=dailyGoal(state.targets,metric,selected);
 const color=metricColor(metric),unit=metricUnit(metric);
 const navigate=(delta:number)=>{
  const next=shiftDate(selected,delta*7);
  if(next>today&&delta>0)return;
  setSelected(latestReported(next));
 };
 const headline=active.known?displayNumber(active.total):'—';
 const status=active.partial?'Partial nutrition: some entries have unreported values':
  !active.known?'No reported value on this day':
  goal==null||goal<=0?'No daily goal available':
  Math.abs(active.total-goal)<.000001?'On target':
  active.total>goal?'Over by '+displayNumber(active.total-goal)+' '+unit:
  'Under by '+displayNumber(goal-active.total)+' '+unit;
 // The card owns available space. Measure it so the plotted content fills its interior,
 // rather than retaining an unrelated 255px cap inside a flex-expanded card.
 const minimumChartHeight=Math.max(145,Math.min(255,Math.floor(height*.9-475)));
 const [chartCardHeight,setChartCardHeight]=useState(0);
 const chartHeight=chartCardHeight>0?Math.max(145,chartCardHeight-18):minimumChartHeight;
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} onClose={onClose} title={nutrientDisplayLabel(metric,'full')}
  rightAction="none" dismissLabel="Close" scrollContent={false}
  testID="week-detail-fixed-modal">
  <View style={{flex:1,gap:10}}>
   <View testID="week-consumed-goal" style={{...fixedModalCardSurface,borderRadius:radii.card,
    minHeight:105,paddingHorizontal:10,paddingVertical:spacing.md,gap:5,alignItems:'center',justifyContent:'center'}}>
    <View style={{flexDirection:'row',justifyContent:'center',alignItems:'center',gap:spacing.sm}}>
     <MetricGlyph metric={metric} size={26} badge/>
     <Text style={{fontSize:typography.hero,fontWeight:'600',color,fontVariant:['tabular-nums']}}>{headline}</Text>
     <Text style={{fontSize:typography.body,color:colors.muted}}>
      {goal!=null?' / '+displayNumber(goal):''} {unit}
     </Text>
    </View>
    <Text style={{fontSize:typography.caption,color:colors.muted}}>
     {new Date(selected+'T12:00:00Z').toLocaleDateString('en-US',{
      weekday:'long',month:'short',day:'numeric',timeZone:'UTC'})}
    </Text>
    <Text testID="goal-week-status" style={{fontSize:typography.secondary,fontWeight:'500',color:colors.ink}}>
     {status}
    </Text>
   </View>
   <View testID="week-meal-legend" style={{flexDirection:'row',flexWrap:'wrap',
    justifyContent:'space-between',rowGap:7}}>
    {MEALS.map((meal,i)=>{
     const part=active.parts[i]!;
     const share=active.known&&!active.partial&&active.total>0?
      Math.round(part.value/active.total*100):null;
     return <View key={meal} style={{...fixedModalCardSurface,width:'49%',minHeight:62,
      borderRadius:radii.card,paddingHorizontal:10,paddingVertical:7,justifyContent:'center',gap:3}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:6}}>
       <View style={{width:9,height:9,borderRadius:5,backgroundColor:mealPalette[i]}}/>
       <Text style={{fontSize:typography.caption,color:colors.ink}}>{meal}</Text>
      </View>
      <View style={{flexDirection:'row',alignItems:'baseline',gap:spacing.xs}}>
       <Text numberOfLines={1} style={{flex:1,fontSize:typography.secondary,fontWeight:'600',color:colors.ink,
        fontVariant:['tabular-nums']}}>
        {part.reported?displayNumber(part.value)+' '+unit:part.entries?'—':'0 '+unit}
       </Text>
       <Text style={{fontSize:typography.micro,color:colors.muted}}>{share==null?'—':share+'%'}</Text>
      </View>
     </View>;
    })}
   </View>
   <View testID="week-chart-card" onLayout={event=>{
    const measured=Math.round(event.nativeEvent.layout.height);
    setChartCardHeight(previous=>previous===measured?previous:measured);
   }} style={{...fixedModalCardSurface,borderRadius:radii.card,
    padding:9,flex:1,minHeight:minimumChartHeight+18}}>
    <TrendChart points={data.map(item=>({label:new Date(item.date+'T12:00:00Z')
      .toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'}),value:item.total,
      known:item.known,partial:item.partial}))}
     stacks={data.map(item=>item.parts.map(part=>part.value))} stackColors={mealPalette}
     color={color} target={goal} period="Weekly" height={chartHeight} unit={unit}
     selectedIndex={active.known?data.findIndex(item=>item.date===selected):-1}
     onSelect={i=>{if(data[i]?.known&&!data[i]?.future)setSelected(data[i]!.date);}}/>
   </View>
   <PeriodNavPill testID="week-navigation-pill" previousLabel="Previous week" nextLabel="Next week"
    label={periodRangeLabel(selected,'Weekly')} onPrevious={()=>navigate(-1)}
    onNext={()=>navigate(1)} nextDisabled={start>=currentWeek}/>
  </View>
 </FixedModal>;
}
