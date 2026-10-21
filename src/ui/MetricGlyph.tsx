import React from 'react';
import {View} from 'react-native';
import {Candy,Coffee,Droplet,Droplets,Flame,Gem,HeartPulse,Layers,Leaf,Sun,Trophy,UtensilsCrossed,Wheat,Zap} from 'lucide-react-native';
import type {WidgetMetric} from '../domain/types';
import {colors,metricColor} from './tokens';

const glyphs={
 calories:Flame,protein:UtensilsCrossed,carbohydrates:Wheat,total_fat:Droplet,
 water:Droplets,streak:Trophy,combined_macros:Layers,net_carbs:Wheat,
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
export function CategoryGlyph({category}:{category:string}){
 const Icon=category==='Carbs'?Wheat:category==='Fats'?Droplet:category==='Sugar'?Candy:
  category==='Vitamins'?Sun:category==='Minerals'?Gem:category==='Core Nutrition'?UtensilsCrossed:Layers;
 return <View style={{width:25,alignItems:'center',justifyContent:'center'}}>
  <Icon size={18} strokeWidth={2} color={category==='Core Nutrition'?colors.accent:colors.micro}/>
 </View>;
}
