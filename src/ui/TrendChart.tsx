import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {displayNumber} from './metricMath';
import {colors} from './tokens';
export type ChartPoint={label:string;value:number;known:boolean;partial?:boolean};
type Props={points:ChartPoint[];color:string;target?:number|null;height?:number;
 selectedIndex?:number;onSelect?:(index:number)=>void;unit?:string};
export function TrendChart({points,color,target=null,height=170,selectedIndex,onSelect,unit=''}:Props){
 const max=Math.max(1,...points.filter(p=>p.known).map(p=>p.value),target??0);
 const labels=[1,.75,.5,.25,0];
 const plotHeight=height-24;
 return <View style={{gap:6}}>
  <View style={{height:plotHeight+5,paddingLeft:43}}>
   {labels.map(step=><View pointerEvents="none" key={step}
    style={{position:'absolute',left:0,right:0,top:(1-step)*plotHeight,height:1,
     flexDirection:'row',alignItems:'center'}}>
    <Text style={{width:38,textAlign:'right',fontSize:10.5,color:colors.muted,
     fontVariant:['tabular-nums']}}>{displayNumber(max*step)}</Text>
    <View style={{marginLeft:5,flex:1,height:1,backgroundColor:step===0?'#BCC6BF':'#E7ECE8'}}/>
   </View>)}
   {target!=null&&target>0&&<View pointerEvents="none" style={{position:'absolute',left:43,right:0,
    top:(1-target/max)*plotHeight,borderTopWidth:1,borderTopColor:colors.accent,borderStyle:'dashed'}}/>}
   <View style={{flexDirection:'row',height:plotHeight,marginLeft:5,alignItems:'flex-end',gap:3}}>
    {points.map((p,i)=>{
     const selected=i===selectedIndex;
     const barHeight=p.known?Math.max(p.value>0?3:1,p.value/max*(plotHeight-1)):0;
     return <Pressable key={i} accessibilityRole="button" accessibilityLabel={p.label+': '+(p.known?displayNumber(p.value)+' '+unit:'no reported data')}
      accessibilityState={{selected}} onPress={()=>onSelect?.(i)}
      style={{flex:1,height:plotHeight,alignItems:'center',justifyContent:'flex-end',borderRadius:5,
       backgroundColor:selected?'rgba(22,163,74,.07)':'transparent'}}>
      <View style={{width:'80%',minWidth:3,maxWidth:31,height:barHeight,
       backgroundColor:p.known?color:'#C7D2CA',borderTopLeftRadius:4,borderTopRightRadius:4,
       opacity:selected?1:.78}}/>
      {!p.known&&<View style={{width:'80%',maxWidth:31,height:3,backgroundColor:'#C7D2CA',borderRadius:2}}/>}
     </Pressable>;
    })}
   </View>
  </View>
  <View style={{flexDirection:'row',paddingLeft:48,gap:3}}>
   {points.map((p,i)=><Text key={i} numberOfLines={1} style={{flex:1,textAlign:'center',
    fontSize:points.length>14?9:11,color:i===selectedIndex?colors.accent:colors.muted}}>
    {points.length>14&&i%5!==0?'':p.label}
   </Text>)}
  </View>
  {target!=null&&target>0&&<Text style={{fontSize:11,color:colors.muted,textAlign:'right'}}>
   <Text style={{color:colors.accent}}>—</Text> Goal {displayNumber(target)} {unit}
  </Text>}
 </View>;
}
