import React,{useState} from 'react';
import {Platform,Pressable,Text,View,type DimensionValue} from 'react-native';
import {displayNumber} from './metricMath';
import {colors,flatSelectionColor,metricColor} from './tokens';
import {chartAxis,visibleXAxisTicks,type PeriodAxis} from './chartAxis';

export type ChartPoint={label:string;value:number;known:boolean;partial?:boolean};
type Props={points:ChartPoint[];color:string;target?:number|null;height?:number;
 selectedIndex?:number;onSelect?:(index:number)=>void;unit?:string;
 stacks?:number[][];stackColors?:string[];compact?:boolean;showYAxis?:boolean;period?:PeriodAxis};
export function TrendChart({points,color,target=null,height=222,selectedIndex=-1,onSelect,
 unit='',stacks,stackColors,compact=false,showYAxis=false,period='Weekly'}:Props){
 const [plotWidth,setPlotWidth]=useState(0);
 const plotHeight=Math.max(42,height-34);
 const axis=chartAxis(points,target);
 const ceiling=axis.max;
 const gap=compact?7:3;
 const scaled=!compact||showYAxis;
 const ticks=compact?axis.ticks.slice(1):axis.ticks;
 const axisWidth=scaled?(compact?38:49):0;
 const leftInset=scaled?(compact?4:5):0;
 const innerWidth=Math.max(0,plotWidth-axisWidth-leftInset);
 const macroColors=stackColors??[metricColor('protein'),metricColor('carbohydrates'),metricColor('total_fat')];
 return <View testID="fixed-trend-chart" style={{height,width:'100%',overflow:'hidden'}}>
  <View onLayout={e=>setPlotWidth(Math.round(e.nativeEvent.layout.width))} style={{height:plotHeight,paddingLeft:axisWidth}}>
   {scaled&&axis.ticks.map((value,i)=>{
    const y=(1-i/3)*(plotHeight-1);
    return <React.Fragment key={i}>
     <Text testID="chart-y-axis-tick" style={{position:'absolute',top:Math.max(0,y-8),
      left:0,width:compact?32:41,textAlign:'right',fontSize:Platform.OS==='ios'?(compact?11:12):compact?9:10,color:colors.muted,
      fontVariant:['tabular-nums']}}>
      {value.toLocaleString(undefined,{maximumFractionDigits:Math.abs(axis.step)<1?3:0})}
     </Text>
     {i>0&&i<3&&<View pointerEvents="none" style={{position:'absolute',top:y,
      left:axisWidth+leftInset,right:0,height:1,backgroundColor:colors.line}}/>}
    </React.Fragment>;
   })}
   {compact&&!showYAxis&&ticks.slice(0,3).map((value,i)=><View key={value} pointerEvents="none"
    style={{position:'absolute',top:(1-(i+1)/3)*(plotHeight-1),left:0,right:0,
     height:1,backgroundColor:colors.line}}/>)}
   {scaled&&<View testID="chart-y-axis-line" pointerEvents="none"
    style={{position:'absolute',left:axisWidth+leftInset,top:0,
     width:1,height:plotHeight,backgroundColor:'#B9C2CC'}}/>}
   {target!=null&&target>0&&Number.isFinite(target)&&!compact&&<View testID="chart-goal-line" pointerEvents="none"
    style={{position:'absolute',top:(1-target/ceiling)*(plotHeight-1),
     left:axisWidth+leftInset,right:0,borderTopColor:colors.accent,
     borderTopWidth:1.5,borderStyle:'dashed',zIndex:1}}/>}
   <View style={{height:plotHeight-1,flexDirection:'row',alignItems:'flex-end',
    marginLeft:leftInset,gap}}>
    {points.map((point,i)=>{
     const selected=i===selectedIndex;
     const barHeight=point.known?Math.max(point.value>0?3:1,point.value/ceiling*(plotHeight-1)):0;
     const values=stacks?.[i]??[0,0,0];
     return <Pressable key={i} accessibilityRole="button"
      accessibilityLabel={point.label+': '+(point.known?displayNumber(point.value)+' '+unit:'no reported data')}
      accessibilityState={{selected}} disabled={!onSelect} onPress={()=>onSelect?.(i)}
      style={{flex:1,height:plotHeight-1,justifyContent:'flex-end',alignItems:'center',
       borderRadius:5,backgroundColor:selected?flatSelectionColor:'transparent'}}>
      {point.known?<View testID={'chart-bar-'+i} style={{height:barHeight,width:'80%',maxWidth:compact?34:31,
       minWidth:3,borderTopLeftRadius:4,borderTopRightRadius:4,overflow:'hidden',
       justifyContent:'flex-end',backgroundColor:stacks?'transparent':color,
       opacity:selected?1:.88}}>
       {stacks?values.map((_,j)=>j).reverse().map(j=>values[j]!>0?<View key={j}
        style={{height:((values[j]!/Math.max(point.value,1)*100)+'%') as DimensionValue,
         backgroundColor:macroColors[j]??color}}/>:null):null}
      </View>:<View style={{width:'65%',maxWidth:31,height:3,
       borderRadius:2,backgroundColor:'#C8D0D8'}}/>}
     </Pressable>;
    })}
   </View>
   <View testID="chart-x-axis-baseline" pointerEvents="none"
    style={{position:'absolute',top:plotHeight-1,left:axisWidth+leftInset,right:0,
     height:1,backgroundColor:'#B9C2CC',zIndex:2}}/>
  </View>
  <View testID="chart-x-labels" style={{height:26,marginTop:8,
   marginLeft:axisWidth+leftInset,position:'relative'}}>
   {plotWidth>0&&visibleXAxisTicks(points.map(p=>p.label),period,innerWidth).map(({index,label})=>{
    const slot=(innerWidth-Math.max(0,points.length-1)*gap)/Math.max(1,points.length);
    const center=(index+.5)*slot+index*gap;
    const labelWidth=period==='Yearly'?42:period==='Monthly'?30:28;
    return <Text testID="chart-x-visible-tick" key={index} numberOfLines={1}
     style={{position:'absolute',left:Math.max(0,Math.min(innerWidth-labelWidth,center-labelWidth/2)),
      width:labelWidth,textAlign:'center',fontSize:Platform.OS==='ios'?12:11,
      color:selectedIndex===index?colors.accent:colors.muted}}>{label}</Text>;
   })}
  </View>
 </View>;
}
