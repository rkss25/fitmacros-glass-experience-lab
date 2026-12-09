import React,{useEffect,useState} from 'react';
import {Animated,Platform,Pressable,Text,View} from 'react-native';
import {SlidingSelectionFill} from './GlassSurface';
import {NativePeriodTabs} from './NativePeriodTabs';
import {colors,flatTrackFill,sectionStackGap} from './tokens';
import {useReducedMotion} from './motionPreference';

type Props={
 items:readonly string[];
 /** Exact fetched counts, opt-in; ordinary content tabs are unchanged. */
 counts?:readonly number[];
 selectedIndex:number;
 onSelect:(index:number)=>void;
 testID?:string;
 selectionTestID?:string;
};

/** ONE shared content-level segmented selector for metric details and Insights.
 * iOS owns system SwiftUI control/material/motion; fallback preserves the
 * original detailed-metric sliding selection, geometry and interaction.
 * Do not add screen-specific matte-tab variants.
 */
export function SegmentedTabs({
 items,counts,selectedIndex,onSelect,testID='shared-segmented-tabs',
 selectionTestID='period-active-selection'
}:Props){
 const reduced=useReducedMotion();
 const [width,setWidth]=useState(0);
 const [slide]=useState(()=>new Animated.Value(selectedIndex));
 const [moving,setMoving]=useState(false);
 useEffect(()=>{
  if(Platform.OS==='ios')return;
  if(reduced){slide.stopAnimation();slide.setValue(selectedIndex);return;}
  Animated.spring(slide,{toValue:selectedIndex,useNativeDriver:true,
   friction:10,tension:95}).start(({finished})=>{if(finished)setMoving(false);});
  return ()=>slide.stopAnimation();
 },[selectedIndex,slide,reduced]);
 const segmentWidth=Math.max(0,(width-8)/Math.max(1,items.length));
 const maxIndex=Math.max(1,items.length-1);
 const actualCounts=counts?.length===items.length?counts:undefined;
 const labels=actualCounts?items.map((name,index)=>name+' '+String(actualCounts[index])):items;
 if(Platform.OS==='ios'){
  return <View testID={testID} style={{marginBottom:sectionStackGap}}>
   <NativePeriodTabs items={labels} selectedIndex={selectedIndex} onSelect={onSelect}
    testID={testID+'-native'}/>
  </View>;
 }
 return <View testID={testID} onLayout={event=>setWidth(event.nativeEvent.layout.width)}
  style={{height:44,borderRadius:22,paddingHorizontal:4,marginBottom:sectionStackGap,
   backgroundColor:flatTrackFill,flexDirection:'row'}}>
  {segmentWidth>0&&<Animated.View pointerEvents="none" style={{position:'absolute',
   top:2,left:4,height:40,width:segmentWidth,borderRadius:20,
   transform:[{translateX:slide.interpolate({
    inputRange:[0,maxIndex],outputRange:[0,segmentWidth*maxIndex],
    extrapolate:'clamp'
   })}]}}>
   <SlidingSelectionFill radius={20} moving={moving} testID={selectionTestID}
    style={{flex:1,borderRadius:20}}/>
  </Animated.View>}
  {items.map((name,index)=><Pressable key={name} accessibilityRole="button"
   accessibilityLabel={actualCounts?name+', '+String(actualCounts[index])+' results':name+' view'} accessibilityState={{selected:index===selectedIndex}}
   onPress={()=>{
    if(index===selectedIndex)return;
    setMoving(!reduced);onSelect(index);
   }}
   style={{flex:1,minHeight:44,alignItems:'center',justifyContent:'center'}}>
   <Text style={{fontSize:13,fontWeight:index===selectedIndex?'600':'500',
    color:colors.ink}} numberOfLines={actualCounts?1:undefined}>{name}{actualCounts?<Text style={{fontSize:11,fontWeight:'400'}}> {actualCounts[index]}</Text>:null}</Text>
  </Pressable>)}
 </View>;
}
