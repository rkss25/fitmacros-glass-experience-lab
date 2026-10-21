import React,{useState} from 'react';
import {Animated,Pressable,Text,View,type DimensionValue} from 'react-native';
import {useRouter} from 'expo-router';
import {Trophy} from 'lucide-react-native';
import type {LogEntry,WidgetMetric} from '../domain/types';
import {widgetLabel} from '../domain/logic';
import {displayNumber,metricUnit} from './metricMath';
import {colors,metricColor,nutrientTracks,spacing,widgetHeight} from './tokens';
import {macroDistribution} from './widgetMath';

type Props={metric:WidgetMetric;value:number|null;goal?:number|null;mode:'daily'|'insights';
 history?:{value:number;known:boolean}[];partial?:boolean;selectedDay?:string;
 onPress?:()=>void;macroEntries?:LogEntry[]};
export function MetricTile({metric,value,goal=null,mode,history=[],partial=false,
 selectedDay,onPress,macroEntries=[]}:Props){
 const router=useRouter(),color=metricColor(metric),unit=metricUnit(metric);
 const [scale]=useState(()=>new Animated.Value(1));
 const pulse=(toValue:number)=>Animated.spring(scale,{toValue,useNativeDriver:true,
  friction:7,tension:210}).start();
 const track=nutrientTracks[metric as keyof typeof nutrientTracks]??'#E7EDF6';
 const fraction=goal&&goal>0&&value!=null?Math.min(100,Math.max(0,value/goal*100)):0;
 const ceiling=Math.max(goal??0,...history.map(p=>p.value),1);
 const open=onPress??(()=>router.push({pathname:'/metric',params:{metric,day:selectedDay}}));
 const combo=metric==='combined_macros';
 const distribution=combo?macroDistribution(macroEntries):null;
 const standardHeight=combo?widgetHeight.combined:mode==='daily'?widgetHeight.daily:widgetHeight.insights;
 const insightLabels=['M','T','W','T','F','S','S'];
 return <Animated.View style={{width:'100%',minHeight:standardHeight,transform:[{scale}]}}>
  <Pressable accessibilityRole="button" accessibilityLabel={'View '+widgetLabel(metric)+' details'}
   testID={'metric-'+mode+'-'+metric} onPress={open} onPressIn={()=>pulse(1.025)}
   onPressOut={()=>pulse(1)} style={({pressed})=>({
    width:'100%',minWidth:0,minHeight:standardHeight,height:'100%',backgroundColor:pressed?'#F7F9FA':colors.paper,
    borderRadius:22,paddingHorizontal:spacing.md,paddingVertical:spacing.md,
    justifyContent:'space-between',gap:spacing.xs})}>
   <View style={{flexDirection:'row',alignItems:'center',gap:spacing.xs}}>
    {metric==='streak'&&<Trophy size={18} color="#C69B32" strokeWidth={2.1}/>}
    <Text numberOfLines={1} style={{fontSize:15,fontWeight:'600',color:colors.ink,flex:1}}>
     {widgetLabel(metric)}
    </Text>
   </View>
   {combo&&distribution?<View style={{gap:spacing.md,justifyContent:'center',flex:1}}>
    <View style={{height:14,borderRadius:9,overflow:'hidden',flexDirection:'row',gap:2,
     backgroundColor:'#E8ECF0'}}>
     {distribution.percent.map((p,i)=>p>0?<View key={i} style={{
      width:(p+'%') as DimensionValue,backgroundColor:[metricColor('protein'),
       metricColor('carbohydrates'),metricColor('total_fat')][i]}}/>:null)}
    </View>
    <View style={{flexDirection:'row',justifyContent:'space-between',gap:spacing.sm}}>
     {(['Protein','Carbs','Fats'] as const).map((name,i)=><View key={name} style={{gap:3,flex:1}}>
      <Text style={{fontSize:11,color:colors.muted}}>{name}</Text>
      <Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>
       {distribution.total>0?displayNumber(distribution.percent[i])+'%':'—'}
      </Text>
     </View>)}
    </View>
   </View>:<>
    <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm,minHeight:36}}>
     <Text adjustsFontSizeToFit numberOfLines={1} style={{fontSize:mode==='insights'?28:26,
      fontWeight:'600',color:metric==='streak'||metric==='entries'||metric==='weight'?colors.ink:color,
      letterSpacing:-.6,fontVariant:['tabular-nums'],flexShrink:1}}>
      {displayNumber(value)}
     </Text>
     {mode==='insights'&&metric!=='streak'&&metric!=='entries'&&metric!=='weight'?
      <View style={{gap:1,justifyContent:'center'}}>
       <Text style={{fontSize:11.5,color:colors.muted}}>avg.</Text>
       <Text style={{fontSize:11.5,color:colors.muted}}>{unit}</Text>
      </View>:
      <Text numberOfLines={1} style={{fontSize:12,color:colors.muted}}>
       {goal!=null?' / '+displayNumber(goal)+' '+unit:unit}
      </Text>}
    </View>
    {mode==='daily'?<>
     <View style={{height:6,backgroundColor:track,borderRadius:4,overflow:'hidden'}}>
      <View style={{height:6,width:(fraction+'%') as DimensionValue,backgroundColor:color,borderRadius:4}}/>
     </View>
     <Text numberOfLines={1} style={{fontSize:11,color:colors.muted}}>
      {goal!=null&&goal>0&&value!=null?displayNumber(Math.abs(goal-value))+' '+unit+(value>goal?' over':' remaining'):
       value===null?'Not reported':partial?'Partial food data':metric==='streak'?'Consecutive logging days':'No daily target'}
     </Text>
    </>:<>
     <View style={{height:58,justifyContent:'flex-end',marginTop:spacing.xs}}>
      {[.25,.5,.75].map(frac=><View key={frac} pointerEvents="none"
       style={{position:'absolute',left:0,right:0,bottom:frac*48,height:1,
        backgroundColor:'#EBEEF1'}}/>)}
      <View style={{height:50,flexDirection:'row',alignItems:'flex-end',gap:5}}>
       {history.slice(0,7).map((p,i)=><View key={i} style={{flex:1,alignItems:'stretch',justifyContent:'flex-end'}}>
        <View style={{height:p.known?Math.max(3,48*p.value/ceiling):3,
         backgroundColor:p.known?color:'#CFD5DA',opacity:p.known?1:.65,
         borderTopLeftRadius:4,borderTopRightRadius:4}}/>
       </View>)}
      </View>
     </View>
     <View style={{flexDirection:'row',gap:5}}>
      {insightLabels.map((day,i)=><Text key={i} style={{flex:1,textAlign:'center',
       fontSize:10.5,color:colors.muted}}>{day}</Text>)}
     </View>
    </>}
   </>}
  </Pressable>
 </Animated.View>;
}
