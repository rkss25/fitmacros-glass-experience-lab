import React from 'react';
import ExpoSegmentedControl from '@expo/ui/community/segmented-control';

type Props={items:readonly string[];selectedIndex:number;onSelect:(index:number)=>void;testID?:string};

/** System SwiftUI segmented selection only. There is no manual lens, gesture
 * handler, JS spring, synthetic refraction or selected accent material.
 */
export function NativePeriodTabs({items,selectedIndex,onSelect,testID='metric-native-period-tabs'}:Props){
 return <ExpoSegmentedControl testID={testID} values={[...items]}
  selectedIndex={selectedIndex} style={{width:'100%',height:44}}
  onChange={event=>{
   const next=event.nativeEvent.selectedSegmentIndex;
   if(next>=0&&next<items.length&&next!==selectedIndex)onSelect(next);
  }}/>;
}
