import {View} from 'react-native';
import {NativePeriodTabs} from './NativePeriodTabs';
import {spacing} from './tokens';

type Props={
 items:readonly string[];
 selectedIndex:number;
 onSelect:(index:number)=>void;
 testID?:string;
 selectionTestID?:string;
};

/** ONE shared iOS system segmented control, used by metric details and Insights.
 * No fallback indicator, JS spring, Android or web tab renderer. The system
 * owns the selection material and motion. Retain compatible consumer props.
 */
export function SegmentedTabs({items,selectedIndex,onSelect,testID='shared-segmented-tabs'}:Props){
 return <View testID={testID} style={{marginBottom:spacing.base}}>
  <NativePeriodTabs items={items} selectedIndex={selectedIndex} onSelect={onSelect}
   testID={testID+'-native'}/>
 </View>;
}
