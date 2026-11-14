import React from 'react';
import {Platform,Text,View} from 'react-native';
import {MatteAction} from './MatteAction';
import {NativePeriodTabs} from './NativePeriodTabs';
import {colors,spacing,radii} from './tokens';

export type InsightsSection='insights'|'simulator';
const items=[{value:'insights',label:'Insights'},{value:'simulator',label:'Simulator'}] as const;

/** One content selector, with the existing real iOS native segmented control. */
export function InsightsSectionTabs({selected,onChange}:{selected:InsightsSection;onChange:(view:InsightsSection)=>void}){
 if(Platform.OS==='ios')return <NativePeriodTabs items={items.map(item=>item.label)}
  selectedIndex={selected==='insights'?0:1} onSelect={index=>onChange(items[index]!.value)}
  testID="insights-section-tabs"/>;
 return <View testID="insights-section-tabs"
  style={{flexDirection:'row',gap:spacing.xs,padding:4,
   backgroundColor:colors.paper,borderRadius:radii.field,marginBottom:spacing.md}}>
  {items.map(item=><MatteAction key={item.value} kind="selection" immediate
   label={'Show '+item.label} accessibilityState={{selected:item.value===selected}}
   onPress={()=>onChange(item.value)}
   style={{flex:1,minHeight:44,alignItems:'center',justifyContent:'center',borderRadius:12}}>
   <Text style={{fontSize:14,fontWeight:item.value===selected?'600':'500',
    color:item.value===selected?colors.ink:colors.muted}}>{item.label}</Text>
  </MatteAction>)}
 </View>;
}
