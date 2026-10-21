import React from 'react';
import {Pressable,Text,View,type DimensionValue} from 'react-native';
import {displayNumber} from './metricMath';
import {colors,metricColor} from './tokens';

export type ChartPoint={label:string;value:number;known:boolean;partial?:boolean};
type Props={points:ChartPoint[];color:string;target?:number|null;height?:number;
 selectedIndex?:number;onSelect?:(index:number)=>void;unit?:string;
 stacks?:[number,number,number][];scaleMax?:number;compact?:boolean};
export function TrendChart({points,color,target=null,height=222,selectedIndex=-1,onSelect,
 unit='',stacks,scaleMax,compact=false}:Props){
 const plotHeight=Math.max(42,height-31);
 const ceiling=Math.max(1,scaleMax??0,...points.filter(p=>p.known).map(p=>p.value),target??0);
 const axisWidth=compact?0:44;
 const labels=[1,.75,.5,.25,0];
 const macroColors=[metricColor('protein'),metricColor('carbohydrates'),metricColor('total_fat')];
 return <View testID="fixed-trend-chart" style={{height,width:'100%',overflow:'hidden'}}>
  <View style={{height:plotHeight+3,paddingLeft:axisWidth}}>
   {!compact&&labels.map(step=><View key={step} pointerEvents="none"
    style={{position:'absolute',top:(1-step)*plotHeight,left:0,right:0,
     flexDirection:'row',alignItems:'center'}}>
    <Text style={{width:39,textAlign:'right',fontSize:10,color:colors.muted,
     fontVariant:['tabular-nums']}}>{displayNumber(ceiling*step)}</Text>
    <View style={{flex:1,height:1,marginLeft:5,backgroundColor:colors.line}}/>
   </View>)}
   {compact&&labels.slice(0,4).map(step=><View pointerEvents="none" key={step}
    style={{position:'absolute',top:(1-step)*plotHeight,left:0,right:0,
     height:1,backgroundColor:colors.line}}/>)}
   {target!=null&&target>0&&!compact&&<View pointerEvents="none"
    style={{position:'absolute',top:(1-target/ceiling)*plotHeight,
     left:axisWidth,right:0,borderTopColor:colors.accent,
     borderTopWidth:1,borderStyle:'dashed'}}/>}
   <View style={{height:plotHeight,flexDirection:'row',alignItems:'flex-end',
    marginLeft:compact?0:5,gap:compact?7:3}}>
    {points.map((point,i)=>{
     const selected=i===selectedIndex;
     const barHeight=point.known?Math.max(point.value>0?3:1,point.value/ceiling*(plotHeight-2)):0;
     const values=stacks?.[i]??[0,0,0];
     return <Pressable key={i} accessibilityRole="button"
      accessibilityLabel={point.label+': '+(point.known?displayNumber(point.value)+' '+unit:'no reported data')}
      accessibilityState={{selected}} disabled={!onSelect} onPress={()=>onSelect?.(i)}
      style={{flex:1,height:plotHeight,justifyContent:'flex-end',alignItems:'center',
       borderRadius:5,backgroundColor:selected?'rgba(65,76,92,.07)':'transparent'}}>
      {point.known?<View style={{height:barHeight,width:'80%',maxWidth:compact?34:31,
       minWidth:3,borderTopLeftRadius:4,borderTopRightRadius:4,overflow:'hidden',
       justifyContent:'flex-end',backgroundColor:stacks?'transparent':color,
       opacity:selected?1:.88}}>
       {stacks?[2,1,0].map(j=>values[j]!>0?<View key={j}
        style={{height:((values[j]!/Math.max(point.value,1)*100)+'%') as DimensionValue,
         backgroundColor:macroColors[j]}}/>:null):null}
      </View>:<View style={{width:'65%',maxWidth:31,height:3,
       borderRadius:2,backgroundColor:'#C8D0D8'}}/>}
     </Pressable>;
    })}
   </View>
  </View>
  <View style={{height:25,flexDirection:'row',paddingLeft:axisWidth+(compact?0:5),gap:compact?7:3}}>
   {points.map((p,i)=><Text key={i} numberOfLines={1} style={{flex:1,
    textAlign:'center',fontSize:points.length>14?9:11,
    color:selectedIndex===i?colors.accent:colors.muted}}>
    {points.length>14&&i%5!==0?'':p.label}
   </Text>)}
  </View>
 </View>;
}
