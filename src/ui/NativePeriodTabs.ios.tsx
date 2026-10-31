import React from 'react';
import {NativeGlassTabs} from './NativeGlassTabs';
type Props={items:readonly string[];selectedIndex:number;onSelect:(index:number)=>void;testID?:string};
/** Original compact 44pt neutral period tabs, with real iOS GlassView material.
 * MetricDetail retains its date state, selection semantics and chart math.
 */
export function NativePeriodTabs({items,selectedIndex,onSelect,testID='metric-native-period-tabs'}:Props){
 return <NativeGlassTabs testID={testID} mode="period" height={44}
  items={items.map((label,index)=>({key:String(index),label}))}
  selectedIndex={selectedIndex} onSelect={onSelect}/>;
}
