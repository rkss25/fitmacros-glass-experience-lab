import React from 'react';
import {View} from 'react-native';
import {Atom,Beer,Candy,Carrot,Coffee,Droplet,Layers,Leaf,Pill,Trophy,UtensilsCrossed,Weight} from 'lucide-react-native';
import type {WidgetMetric} from '../domain/types';
import {metricColor} from './tokens';
import {nutrientIconComponents} from './NutrientIcons';

// This map is canonical for widgets, manager rows and metric details.
// No separate color for minor groups: metricColor assigns micronutrient blue.
// The Library owns its food glyph. Micronutrients use separate shared glyph families.
const glyphs={
 ...nutrientIconComponents,streak:Trophy,combined_macros:Layers,
 net_carbs:Carrot,fiber:Carrot,
 total_sugars:Candy,added_sugars:Candy,sugar_alcohols:Candy,
 saturated_fat:Droplet,trans_fat:Droplet,monounsaturated_fat:Droplet,
 polyunsaturated_fat:Droplet,cholesterol:Droplet,
 caffeine:Coffee,weight:Weight,entries:UtensilsCrossed,alcohol:Beer,
} as const;
export function MetricGlyph({metric,size=18,badge=false}:{metric:WidgetMetric;size?:number;badge?:boolean}){
 const Icon=metric.startsWith('vitamin_')?Pill:
  ['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'].includes(metric)?Atom:
  glyphs[metric as keyof typeof glyphs]??Leaf;
 if(badge)return <View testID={'metric-badge-'+metric} accessible={false} style={{width:size,height:size,borderRadius:size/2,
  backgroundColor:metricColor(metric),alignItems:'center',justifyContent:'center'}}>
  <Icon size={Math.round(size*.58)} strokeWidth={2.35} color="#FFFFFF"/>
 </View>;
 return <Icon size={size} strokeWidth={2.2} color={metricColor(metric)}/>;
}
