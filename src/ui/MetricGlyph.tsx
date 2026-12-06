import React from 'react';
import {Atom,Beer,Candy,Carrot,Coffee,Droplet,Layers,Leaf,Pill,Trophy,UtensilsCrossed,Weight} from 'lucide-react-native';
import type {WidgetMetric} from '../domain/types';
import {NumbersGlyph} from './NumbersGlyph';
import {metricColor} from './tokens';
import {CircularMetricBadge,nutrientIconComponents} from './NutrientIcons';

// This map is canonical for widgets, manager rows and metric details.
// No separate color for minor groups: metricColor assigns micronutrient blue.
// The Library owns its food glyph. Micronutrients use separate shared glyph families.
const glyphs={
 ...nutrientIconComponents,streak:Trophy,combined_macros:Layers,
 net_carbs:Carrot,fiber:Carrot,
 total_sugars:Candy,added_sugars:Candy,sugar_alcohols:Candy,
 saturated_fat:Droplet,trans_fat:Droplet,monounsaturated_fat:Droplet,
 polyunsaturated_fat:Droplet,cholesterol:Droplet,
 caffeine:Coffee,weight:Weight,serving:NumbersGlyph,entries:UtensilsCrossed,alcohol:Beer,
} as const;
export function MetricGlyph({metric,size=18,badge=false}:{metric:WidgetMetric|'serving';size?:number;badge?:boolean}){
 const Icon=metric.startsWith('vitamin_')?Pill:
  ['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'].includes(metric)?Atom:
  glyphs[metric as keyof typeof glyphs]??Leaf;
 if(badge)return <CircularMetricBadge testID={'metric-badge-'+metric} size={size} color={metricColor(metric)}>
  <Icon size={Math.round(size*.58)} strokeWidth={2.35} color="#FFFFFF"/>
 </CircularMetricBadge>;
 return <Icon size={size} strokeWidth={2.2} color={metricColor(metric)}/>;
}
