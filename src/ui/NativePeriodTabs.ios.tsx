import React from 'react';
import {Host,Picker,Text as SwiftText} from '@expo/ui/swift-ui';
import {font,foregroundStyle,pickerStyle,tag} from '@expo/ui/swift-ui/modifiers';
import {colors} from './tokens';
import ExpoSegmentedControl from '@expo/ui/community/segmented-control';

type Props={items:readonly string[];counts?:readonly number[];selectedIndex:number;onSelect:(index:number)=>void;testID?:string};

/** System SwiftUI segmented selection only. There is no manual lens, gesture
 * handler, JS spring, synthetic refraction or selected accent material.
 */
export function NativePeriodTabs({items,counts,selectedIndex,onSelect,testID='metric-native-period-tabs'}:Props){
 // The community control wraps the same SwiftUI segmented Picker, but its
 // string-only labels cannot express independently styled counts.
 if(counts?.length===items.length)return <Host style={{width:'100%',height:44}}>
  <Picker label="Search results" selection={selectedIndex} modifiers={[pickerStyle('segmented')]}
   onSelectionChange={next=>{if(typeof next==='number'&&next>=0&&next<items.length&&next!==selectedIndex)onSelect(next);}}>
   {items.map((name,index)=><SwiftText key={name} modifiers={[tag(index),font({weight:'regular'})]}>
    {name}<SwiftText modifiers={[font({weight:'regular'}),foregroundStyle(colors.muted)]}> ({counts[index]})</SwiftText>
   </SwiftText>)}
  </Picker>
 </Host>;
 return <ExpoSegmentedControl testID={testID} values={[...items]}
  selectedIndex={selectedIndex} style={{width:'100%',height:44}}
  onChange={event=>{
   const next=event.nativeEvent.selectedSegmentIndex;
   if(next>=0&&next<items.length&&next!==selectedIndex)onSelect(next);
  }}/>;
}
