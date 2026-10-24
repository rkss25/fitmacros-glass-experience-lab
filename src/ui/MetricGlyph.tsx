import React from 'react';
import {View} from 'react-native';
import {Apple,Beer,Candy,Carrot,Coffee,Droplet,Layers,Leaf,Mountain,Trophy,UtensilsCrossed,Weight} from 'lucide-react-native';
import type {WidgetMetric} from '../domain/types';
import {metricColor,nutrientBadgeIconColor} from './tokens';
import {nutrientIconComponents} from './NutrientIcons';

// This map is canonical for widgets, manager rows and metric details.
// No separate color for minor groups: metricColor assigns micronutrient blue.
// Lucide 0.577 has no Stone export; Mountain is the nearest supported stone motif.
const glyphs={
 ...nutrientIconComponents,streak:Trophy,combined_macros:Layers,
 net_carbs:Carrot,fiber:Carrot,
 total_sugars:Candy,added_sugars:Candy,sugar_alcohols:Candy,
 saturated_fat:Droplet,trans_fat:Droplet,monounsaturated_fat:Droplet,
 polyunsaturated_fat:Droplet,cholesterol:Droplet,
 caffeine:Coffee,weight:Weight,entries:UtensilsCrossed,alcohol:Beer,
} as const;
export function MetricGlyph({metric,size=18,badge=false}:{metric:WidgetMetric;size?:number;badge?:boolean}){
 const Icon=metric.startsWith('vitamin_')?Apple:
  ['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'].includes(metric)?Mountain:
  glyphs[metric as keyof typeof glyphs]??Leaf;
 if(badge)return <View testID={'metric-badge-'+metric} accessible={false} style={{width:size,height:size,borderRadius:size/2,
  backgroundColor:metricColor(metric),alignItems:'center',justifyContent:'center'}}>
  <Icon size={Math.round(size*.58)} strokeWidth={2.35} color={nutrientBadgeIconColor(metric)}/>
 </View>;
 return <Icon size={size} strokeWidth={2.2} color={metricColor(metric)}/>;
}
