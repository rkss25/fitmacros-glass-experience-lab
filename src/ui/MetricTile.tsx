import React from 'react';
import {Pressable,Text,View,type DimensionValue} from 'react-native';
import {useRouter} from 'expo-router';
import type {WidgetMetric} from '../domain/types';
import {widgetLabel} from '../domain/logic';
import {displayNumber,metricUnit} from './metricMath';
import {colors,macroColors,nutrientTracks} from './tokens';
type Props={metric:WidgetMetric;value:number|null;goal?:number|null;mode:'daily'|'insights';
 history?:{value:number;known:boolean}[];partial?:boolean;selectedDay?:string;onPress?:()=>void};
export function MetricTile({metric,value,goal=null,mode,history=[],partial=false,selectedDay,onPress}:Props){
 const router=useRouter(),color=macroColors[metric as keyof typeof macroColors]??colors.accent;
 const track=nutrientTracks[metric as keyof typeof nutrientTracks]??'#DFF4E7';
 const label=widgetLabel(metric),unit=metricUnit(metric);
 const fraction=goal&&goal>0&&value!=null?Math.min(100,Math.max(0,value/goal*100)):0;
 const ceiling=Math.max(goal??0,...history.map(p=>p.value),1);
 const open=onPress??(()=>router.push({pathname:'/metric',params:{metric,day:selectedDay}}));
 return <Pressable accessibilityRole="button" accessibilityLabel={'View '+label+' details'}
  testID={'metric-'+mode+'-'+metric} onPress={open} style={({pressed})=>({
   width:'100%',minWidth:0,backgroundColor:pressed?'#F3FBF5':'#FFFFFF',borderRadius:21,
   paddingHorizontal:13,paddingVertical:mode==='insights'?16:13,gap:mode==='insights'?8:6})}>
  <Text numberOfLines={1} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{label}</Text>
  <View style={{flexDirection:'row',alignItems:'baseline',gap:4,flexWrap:'wrap'}}>
   <Text style={{fontSize:mode==='insights'?26:24,fontWeight:'600',color:metric==='entries'||metric==='streak'||metric==='weight'?colors.ink:color,letterSpacing:-.5,fontVariant:['tabular-nums']}}>{displayNumber(value)}</Text>
   <Text style={{fontSize:12,color:colors.muted}}>{goal!=null?' / '+displayNumber(goal):unit}</Text>
   {goal!=null&&<Text style={{fontSize:10,color:colors.muted}}>{unit}</Text>}
  </View>
  {mode==='daily'?<>
   <View style={{height:6,backgroundColor:track,borderRadius:4,overflow:'hidden'}}>
    <View style={{height:6,width:(fraction+'%') as DimensionValue,backgroundColor:color,borderRadius:4}}/>
   </View>
   <Text numberOfLines={1} style={{fontSize:11,color:colors.muted}}>
    {goal!=null&&goal>0&&value!=null?displayNumber(Math.abs(goal-value))+' '+unit+(value>goal?' over':' remaining'):
     value===null?'Not reported':partial?'Partial food data':'No daily target'}
   </Text>
  </>:<>
   <View style={{height:70,marginTop:2,justifyContent:'flex-end'}}>
    {[.25,.5,.75].map(frac=><View key={frac} pointerEvents="none" style={{position:'absolute',left:0,right:0,
     bottom:frac*65,height:1,backgroundColor:'#E9EEEB'}}/>)}
    <View style={{height:67,flexDirection:'row',alignItems:'flex-end',gap:5}}>
     {history.map((p,i)=><View key={i} style={{flex:1,height:p.known?Math.max(3,65*p.value/ceiling):3,
      backgroundColor:p.known?color:'#C9D1CB',opacity:i===history.length-1?1:.72,
      borderTopLeftRadius:5,borderTopRightRadius:5}}/>)}
    </View>
   </View>
   <Text style={{fontSize:11,color:colors.muted}}>Last 7 days · average{partial?' · partial':''}</Text>
  </>}
 </Pressable>;
}
