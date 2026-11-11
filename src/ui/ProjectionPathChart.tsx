import React from 'react';
import {Text,View} from 'react-native';
import Svg,{Line,Polyline} from 'react-native-svg';
import type {ProjectionPoint} from '../domain/scenarioProjection';
import {colors} from './tokens';

type SeriesKey='baseline'|'cautious'|'scenario'|'target';
export function ProjectionPathChart({points}:{points:readonly ProjectionPoint[]}){
 const values=points.flatMap(p=>[p.baseline,p.cautious,p.scenario,p.target]);
 const min=Math.min(...values)-.6,max=Math.max(...values)+.6;
 const line=(key:SeriesKey)=>points.map((point,index)=>
  (12+index*296/Math.max(1,points.length-1)).toFixed(1)+','+
  (172-(point[key]-min)/Math.max(1,max-min)*156).toFixed(1)).join(' ');
 return <View testID="simulator-projection-chart" style={{gap:8}}>
  <View style={{flexDirection:'row',justifyContent:'space-between'}}>
   <Text style={{fontSize:12,color:colors.muted}}>{max.toFixed(1)} kg</Text>
   <Text style={{fontSize:12,color:colors.muted}}>Illustrative range</Text>
  </View>
  <Svg width="100%" height={190} viewBox="0 0 320 184" accessible={false}>
   {[0,1,2,3,4].map(i=><Line key={i} x1={12} x2={308} y1={16+i*39} y2={16+i*39}
    stroke={colors.line} strokeWidth={1}/>)}
   <Polyline points={line('target')} fill="none" stroke={colors.orange}
    strokeWidth={1.5} strokeDasharray="5 4"/>
   <Polyline points={line('baseline')} fill="none" stroke={colors.muted}
    strokeWidth={1.7} strokeDasharray="4 3"/>
   <Polyline points={line('cautious')} fill="none" stroke={colors.olive}
    strokeWidth={2.2}/>
   <Polyline points={line('scenario')} fill="none" stroke={colors.accent}
    strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
  <View style={{flexDirection:'row',justifyContent:'space-between'}}>
   <Text style={{fontSize:12,color:colors.muted}}>Week 0</Text>
   <Text style={{fontSize:12,color:colors.muted}}>Week {points.at(-1)?.week??0}</Text>
  </View>
  <Text style={{fontSize:12,color:colors.muted}}>Scenario · Baseline · Conservative · Target</Text>
 </View>;
}
