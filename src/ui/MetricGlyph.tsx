import React from 'react';
import {Candy,Carrot,Coffee,Droplet,Gem,HeartPulse,Layers,Leaf,Sun,Trophy,UtensilsCrossed,Zap} from 'lucide-react-native';
import type {WidgetMetric} from '../domain/types';
import {metricColor} from './tokens';
import {nutrientIconComponents} from './NutrientIcons';

const glyphs={
 ...nutrientIconComponents,streak:Trophy,combined_macros:Layers,net_carbs:Carrot,
 fiber:Leaf,total_sugars:Candy,added_sugars:Candy,sugar_alcohols:Candy,
 saturated_fat:Droplet,trans_fat:Droplet,monounsaturated_fat:Droplet,polyunsaturated_fat:Droplet,
 cholesterol:HeartPulse,caffeine:Coffee,weight:HeartPulse,entries:UtensilsCrossed,
 alcohol:Zap,
} as const;
export function MetricGlyph({metric,size=18}:{metric:WidgetMetric;size?:number}){
 const Icon=metric.startsWith('vitamin_')?Sun:
  ['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'].includes(metric)?Gem:
  glyphs[metric as keyof typeof glyphs]??Leaf;
 return <Icon size={size} strokeWidth={2.2} color={metricColor(metric)}/>;
}
