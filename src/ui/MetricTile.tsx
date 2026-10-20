import React from 'react';
import {Pressable,Text,View,type DimensionValue} from 'react-native';
import {useRouter} from 'expo-router';
import type {WidgetMetric} from '../domain/types';
import {widgetLabel} from '../domain/logic';
import {displayNumber,metricUnit} from './metricMath';
import {NutrientIcon,visibleNutrients,type VisibleNutrient} from './NutrientIcons';
import {colors,macroColors} from './tokens';
const isCore=(key:WidgetMetric):key is VisibleNutrient=>
 visibleNutrients.includes(key as VisibleNutrient);
type Props={
 metric:WidgetMetric;value:number|null;goal?:number|null;mode:'daily'|'insights';
 history?:{value:number;known:boolean}[];partial?:boolean;selectedDay?:string;
};
export function MetricTile({metric,value,goal=null,mode,history=[],partial=false,selectedDay}:Props){
 const router=useRouter(),color=macroColors[metric as keyof typeof macroColors]??colors.accent;
 const label=widgetLabel(metric),unit=metricUnit(metric);
 const fraction=goal&&goal>0&&value!=null?Math.min(100,Math.max(0,value/goal*100)):0;
 const ceiling=Math.max(goal??0,...history.map(p=>p.value),1);
 const open=()=>router.push({pathname:'/metric',params:{metric,day:selectedDay}});
 return <Pressable accessibilityRole="button" accessibilityLabel={'View '+label+' details'}
   testID={'metric-'+mode+'-'+metric} onPress={open} style={({pressed})=>({
   flex:1,minWidth:0,backgroundColor:pressed?'#FFFAF6':'#FFFFFF',borderRadius:23,
   paddingHorizontal:14,paddingVertical:mode==='insights'?16:14,gap:mode==='insights'?11:9,
   borderWidth:1,borderColor:'#EEF0EF'})}>
   <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
    {isCore(metric)?<NutrientIcon metric={metric} size={27}/>:<View style={{height:11,width:11,borderRadius:6,backgroundColor:color}}/>}
    <Text numberOfLines={1} style={{flex:1,fontSize:13,fontWeight:'800',color:colors.ink}}>{label}</Text>
   </View>
   <View style={{flexDirection:'row',alignItems:'baseline',gap:4,flexWrap:'wrap'}}>
    <Text style={{fontSize:mode==='insights'?28:25,fontWeight:'800',letterSpacing:-1,color:colors.ink,fontVariant:['tabular-nums']}}>{displayNumber(value)}</Text>
    <Text style={{fontSize:11,color:colors.muted}}>{unit}</Text>
   </View>
   {mode==='daily'?<>
    {goal!=null&&goal>0?<View style={{gap:6}}>
     <View style={{height:6,backgroundColor:'#F1F2F1',borderRadius:5,overflow:'hidden'}}>
      <View style={{width:(fraction+'%') as DimensionValue,height:6,backgroundColor:color,borderRadius:5}}/>
     </View>
     <Text style={{fontSize:11,color:colors.muted}}>{value===null?'No reported data':displayNumber(Math.abs(goal-value))+' '+unit+(value>goal?' over':' remaining')}</Text>
    </View>:<Text style={{fontSize:11,color:colors.muted}}>Consumed today</Text>}
   </>:<>
    <View style={{height:50,flexDirection:'row',alignItems:'flex-end',gap:3}}>
     {history.map((p,i)=><View key={i} style={{flex:1,
      height:p.known?Math.max(4,Math.min(47,47*p.value/ceiling)):4,
      backgroundColor:p.known?color:'#D6DBD7',opacity:i===history.length-1?1:.68,
      borderTopLeftRadius:4,borderTopRightRadius:4}}/>)}
    </View>
    <Text style={{fontSize:11,color:colors.muted}}>7-day average{partial?' · Partial data':''}</Text>
   </>}
 </Pressable>;
}
