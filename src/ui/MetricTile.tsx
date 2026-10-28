import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform,Pressable,Text,View,type DimensionValue} from 'react-native';
import {useRouter} from 'expo-router';
import type {LogEntry,WidgetMetric} from '../domain/types';
import {dateKey,widgetLabel} from '../domain/logic';
import {displayNumber,metricUnit} from './metricMath';
import {colors,flatCardSurface,metricColor,nutrientTracks,spacing,widgetHeight} from './tokens';
import {useMattePress} from './useMattePress';
import {macroStacksForIntervals} from './widgetMath';
import {weekDates} from './weekCalendar';
import {TrendChart} from './TrendChart';
import {MetricGlyph} from './MetricGlyph';

const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
/** Date values enter gently while always reflecting the selected diary date. */
function useDateEntrance(selectedDay?:string){
 const [progress]=useState(()=>new Animated.Value(1)),previous=useRef(selectedDay);
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{
  AccessibilityInfo.isReduceMotionEnabled().then(setReduced).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduced);
  return ()=>sub.remove();
 },[]);
 useLayoutEffect(()=>{
  if(previous.current===selectedDay)return;
  previous.current=selectedDay;
  progress.stopAnimation();
  if(reduced){progress.setValue(1);return;}
  progress.setValue(0);
  Animated.spring(progress,{toValue:1,friction:11,tension:120,useNativeDriver:true}).start();
 },[selectedDay,progress,reduced]);
 return {opacity:progress,transform:[{translateX:progress.interpolate({inputRange:[0,1],outputRange:[10,0]})}]};
}
type Props={metric:WidgetMetric;value:number|null;goal?:number|null;mode:'daily'|'insights';
 history?:{value:number;known:boolean}[];partial?:boolean;selectedDay?:string;
 onPress?:()=>void;macroEntries?:LogEntry[]};

// Shared nutritional values and feedback, but two deliberately different presentations.
export function MetricTile(props:Props){
 if(props.mode==='daily')return <DailyGoalTile {...props}/>;
 return <InsightMetricTile {...props}/>;
}
function DailyGoalTile({metric,value,goal=null,partial=false,onPress,selectedDay}:Props){
 const {color:pressedFill,trigger,release,runAction}=useMattePress();
 const dateEntrance=useDateEntrance(selectedDay);
 const color=metricColor(metric),unit=metricUnit(metric);
 const track=nutrientTracks[metric as keyof typeof nutrientTracks]??'#E6ECF8';
 const progress=goal&&goal>0&&value!==null?Math.max(0,Math.min(100,value/goal*100)):0;
 return <View style={{width:'100%',height:widgetHeight.daily}}>
  <AnimatedPressable testID={'metric-daily-'+metric} accessibilityRole="button"
   accessibilityLabel={'View '+widgetLabel(metric)+' goal details'}
   onPressIn={trigger} onPressOut={release} onPress={()=>{if(onPress)runAction(onPress);}}
   style={{...flatCardSurface,backgroundColor:pressedFill,flex:1,
    paddingHorizontal:spacing.md,paddingVertical:spacing.sm,justifyContent:'space-between'}}>
   <Animated.View style={{flex:1,justifyContent:'space-between',...dateEntrance}}>
   <View style={{flexDirection:'row',alignItems:'center',gap:spacing.xs}}>
    <MetricGlyph metric={metric} size={17}/>
    <Text numberOfLines={1} style={{fontSize:Platform.OS==='ios'?15:14,fontWeight:'600',color:colors.ink,flex:1}}>
     {widgetLabel(metric)}
    </Text>
   </View>
   <View style={{flexDirection:'row',alignItems:'baseline',gap:spacing.xs}}>
    <Text numberOfLines={1} adjustsFontSizeToFit style={{fontSize:23,
     fontWeight:'600',letterSpacing:-.5,color}}>{displayNumber(value)}</Text>
    <Text numberOfLines={1} style={{fontSize:Platform.OS==='ios'?12.5:11.5,color:colors.muted,flexShrink:1}}>
     {goal!=null?' / '+displayNumber(goal)+' '+unit:unit}
    </Text>
   </View>
   <View style={{height:5,borderRadius:4,backgroundColor:track,overflow:'hidden'}}>
    <View style={{height:5,borderRadius:4,width:(progress+'%') as DimensionValue,backgroundColor:color}}/>
   </View>
   <Text numberOfLines={1} style={{fontSize:Platform.OS==='ios'?12:10.5,color:colors.muted}}>
    {value===null?'Not reported':goal!=null&&goal>0?
     displayNumber(Math.abs(goal-value))+' '+unit+(value>goal?' over':' remaining'):
     partial?'Partial nutrient data':'No daily target'}
   </Text>
   </Animated.View>
  </AnimatedPressable>
 </View>;
}
function InsightMetricTile({metric,value,history=[],partial=false,selectedDay,onPress,
 macroEntries=[]}:Props){
 const router=useRouter();
 const {color:pressedFill,trigger,release,runAction}=useMattePress();
 const color=metricColor(metric),unit=metricUnit(metric);
 const combo=metric==='combined_macros';
 const days=weekDates(selectedDay??dateKey());
 const stacks=combo?macroStacksForIntervals(macroEntries,days.map((day,i)=>({label:['M','T','W','T','F','S','S'][i]!,start:day,end:day}))):[];
 const ceiling=Math.max(...history.map(p=>p.value),1);
 const height=Platform.OS==='ios'?(combo?194:190):(combo?widgetHeight.combined:widgetHeight.insights);
 const open=onPress??(()=>router.push({pathname:'/metric',params:{metric,day:selectedDay}}));
 return <View style={{width:'100%',height}}>
  <AnimatedPressable testID={'metric-insights-'+metric} accessibilityRole="button"
   accessibilityLabel={'View '+widgetLabel(metric)+' insights'}
   onPressIn={trigger} onPressOut={release} onPress={()=>runAction(open)}
   style={{...flatCardSurface,backgroundColor:pressedFill,flex:1,
    paddingHorizontal:spacing.md,paddingVertical:spacing.md,justifyContent:'space-between'}}>
   <View style={{flexDirection:'row',alignItems:'center',gap:spacing.xs}}>
    <MetricGlyph metric={metric} size={18}/>
    <Text numberOfLines={1} style={{fontSize:Platform.OS==='ios'?16:15,fontWeight:'600',color:colors.ink,flex:1}}>
     {widgetLabel(metric)}
    </Text>
   </View>
   {combo?<View style={{gap:spacing.xs,justifyContent:'center',flex:1}}>
    <View testID="macro-split-legend" style={{flexDirection:'row',justifyContent:'center',gap:spacing.md}}>
     {(['Protein','Carbs','Fat'] as const).map((label,index)=>
      <View key={label} style={{flexDirection:'row',alignItems:'center',gap:4}}>
       <View style={{width:9,height:9,borderRadius:5,
        backgroundColor:[metricColor('protein'),metricColor('carbohydrates'),metricColor('total_fat')][index]}}/>
       <Text style={{fontSize:Platform.OS==='ios'?12:11,color:colors.muted}}>{label}</Text>
      </View>)}
    </View>
    <TrendChart compact showYAxis height={Platform.OS==='ios'?112:103} points={stacks.map(row=>({label:row.label,value:row.total,
     known:row.known,partial:row.partial}))}
     stacks={stacks.map(row=>row.parts)} color={color} unit="kcal"/>
   </View>:<>
    <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
     <Text adjustsFontSizeToFit numberOfLines={1} style={{fontSize:28,fontWeight:'600',
      color:metric==='streak'||metric==='weight'||metric==='entries'?colors.ink:color,
      letterSpacing:-.6,fontVariant:['tabular-nums'],flexShrink:1}}>{displayNumber(value)}</Text>
     {metric!=='streak'&&metric!=='weight'&&metric!=='entries'?
      <View style={{gap:1,justifyContent:'center'}}>
       <Text style={{fontSize:Platform.OS==='ios'?12.5:11.5,color:colors.muted}}>avg.</Text>
       <Text style={{fontSize:Platform.OS==='ios'?12.5:11.5,color:colors.muted}}>{unit}</Text>
      </View>:<Text style={{fontSize:Platform.OS==='ios'?13:12,color:colors.muted}}>{unit}</Text>}
    </View>
    <View style={{gap:4}}>
     <View style={{height:48,justifyContent:'flex-end'}}>
      <View style={{height:46,flexDirection:'row',alignItems:'flex-end',gap:5}}>
       {history.slice(0,7).map((point,index)=><View key={index} style={{flex:1,justifyContent:'flex-end'}}>
        <View style={{height:point.known?Math.max(3,44*point.value/ceiling):3,
         backgroundColor:point.known?color:'#CBD2DA',
         opacity:point.known?1:.7,borderTopLeftRadius:4,borderTopRightRadius:4}}/>
       </View>)}
      </View>
     </View>
     <View style={{flexDirection:'row',gap:5}}>
      {['M','T','W','T','F','S','S'].map((label,index)=><Text key={index}
       style={{flex:1,textAlign:'center',fontSize:Platform.OS==='ios'?12:10.5,color:colors.muted}}>{label}</Text>)}
     </View>
    </View>
    {partial&&<Text numberOfLines={1} style={{fontSize:Platform.OS==='ios'?12:10,color:colors.muted}}>Reported data only</Text>}
   </>}
  </AnimatedPressable>
 </View>;
}
