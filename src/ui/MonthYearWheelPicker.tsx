import {useEffect,useRef,useState} from 'react';
import {Platform,Pressable,ScrollView,Text,View,type NativeSyntheticEvent,type NativeScrollEvent} from 'react-native';
import {useReducedMotion} from './motionPreference';
import {colors,flatSelectionColor,spacing} from './tokens';
import {calendarBounds,clampCalendarMonth,wheelIndexAt} from './monthCalendarMath';

/** Shared fallback month/year chooser for web, Android and older unlinked
 * iOS binaries. New native builds use SwiftUI's real .wheel Picker.
 */
export const MONTH_LABELS=['January','February','March','April','May','June',
 'July','August','September','October','November','December'] as const;
const YEARS=Array.from({length:201},(_,i)=>1900+i);
const MONTHS=Array.from({length:12},(_,i)=>i+1);
const ROW=44;
const VISIBLE=5;
type WheelProps={
 values:readonly number[];
 selected:number;
 label:(value:number)=>string;
 category:'Month'|'Year';
 onChange:(value:number)=>void;
};


function WheelColumn({values,selected,label,category,onChange}:WheelProps){
 const scroll=useRef<ScrollView>(null);
 const idle=useRef<ReturnType<typeof setTimeout>|null>(null);
 const programmatic=useRef(false);
 const programmaticTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [ready,setReady]=useState(false);
 const initialIndex=Math.max(0,values.indexOf(selected));
 const visualIndex=useRef(initialIndex);
 const [active,setActive]=useState(initialIndex);
 const [lastSelected,setLastSelected]=useState(selected);
 if(lastSelected!==selected){
  setLastSelected(selected);
  setActive(Math.max(0,values.indexOf(selected)));
 }
 const initialized=useRef(false);
 const reduceMotion=useReducedMotion();
 // clamp() expects the ARRAY LENGTH, not its final index. Passing length-1
 // previously made the final year/month unreachable by scrolling.
 const indexAt=(offset:number)=>wheelIndexAt(offset,ROW,values.length);
 const viewAt=(index:number,animated:boolean)=>{
  scroll.current?.scrollTo({x:0,y:index*ROW,animated});
 };
 // Only an externally committed value can reset the wheel position.
 // Intermediate scroll events update the visual highlight, not parent state.
 useEffect(()=>{
  const index=Math.max(0,values.indexOf(selected));
  visualIndex.current=index;
  // State is already updated by the scroll/tap that committed the value;
  // external changes may reposition the wheel without a render cascade.
  if(initialized.current)scroll.current?.scrollTo({x:0,y:index*ROW,animated:false});
 },[selected,values]);
 useEffect(()=>()=>{if(idle.current)clearTimeout(idle.current);
  if(programmaticTimer.current)clearTimeout(programmaticTimer.current);},[]);
 const initialize=()=>{
  if(initialized.current)return;
  initialized.current=true;
  viewAt(initialIndex,false);
  setReady(true);
 };
 const show=(offset:number)=>{
  const next=indexAt(offset);
  if(next!==visualIndex.current){
   visualIndex.current=next;
   setActive(next);
  }
 };
 const commit=(offset:number)=>{
  if(idle.current){clearTimeout(idle.current);idle.current=null;}
  const index=indexAt(offset);
  show(index*ROW);
  viewAt(index,!reduceMotion);
  const value=values[index];
  if(value!==undefined&&value!==selected)onChange(value);
 };
 const onScroll=(event:NativeSyntheticEvent<NativeScrollEvent>)=>{
  const offset=event.nativeEvent.contentOffset.y;
  show(offset);
  // Wheel scrolling has no reliable mousewheel-end callback on RN Web.
  if(Platform.OS==='web'&&!programmatic.current){
   if(idle.current)clearTimeout(idle.current);
   idle.current=setTimeout(()=>commit(offset),140);
  }
 };
 return <View style={{flex:1,gap:spacing.xs}}>
  <Text accessibilityRole="header" style={{textAlign:'center',fontSize:13,
   fontWeight:'500',color:colors.muted}}>{category}</Text>
  <View style={{height:ROW*VISIBLE,overflow:'hidden'}}>
   <View pointerEvents="none" style={{position:'absolute',zIndex:0,
    left:2,right:2,top:ROW*2,height:ROW,borderRadius:ROW/2,
    backgroundColor:flatSelectionColor}}/>
   <ScrollView ref={scroll} testID={'calendar-'+category.toLowerCase()+'-wheel'}
    style={{flex:1,opacity:ready?1:0}}
    nestedScrollEnabled showsVerticalScrollIndicator={false}
    snapToInterval={ROW} decelerationRate="fast"
    scrollEventThrottle={32} keyboardShouldPersistTaps="always"
    onContentSizeChange={initialize}
    onScrollBeginDrag={()=>{programmatic.current=false;
     if(programmaticTimer.current){clearTimeout(programmaticTimer.current);programmaticTimer.current=null;}}}
    onLayout={()=>{if(Platform.OS==='web'&&!initialized.current)requestAnimationFrame(initialize);}}
    onScroll={onScroll}
    onMomentumScrollEnd={event=>{if(!programmatic.current)commit(event.nativeEvent.contentOffset.y);}}
    onScrollEndDrag={event=>{
     const velocity=event.nativeEvent.velocity?.y??0;
     if(!programmatic.current&&(Platform.OS==='web'||Math.abs(velocity)<0.12))
      commit(event.nativeEvent.contentOffset.y);
    }}
    contentContainerStyle={{paddingVertical:ROW*2}}>
    {values.map((value,index)=>{
     const distance=Math.abs(index-active);
     const labelText=label(value);
     return <Pressable key={value} accessibilityRole="button"
      accessibilityLabel={category+' '+labelText}
      accessibilityState={{selected:index===active}}
      onPress={()=>{
       programmatic.current=true;
       if(programmaticTimer.current)clearTimeout(programmaticTimer.current);
       programmaticTimer.current=setTimeout(()=>{programmatic.current=false;programmaticTimer.current=null;},350);
       if(idle.current){clearTimeout(idle.current);idle.current=null;}
       viewAt(index,!reduceMotion);
       show(index*ROW);
       if(value!==undefined&&value!==selected)onChange(value);
      }}
      style={{height:ROW,alignItems:'center',justifyContent:'center'}}>
      <Text numberOfLines={1} style={{fontSize:distance===0?19:17,
       fontWeight:distance===0?'600':'400',
       color:distance===0?colors.ink:colors.muted,
       opacity:distance<=1?1:distance===2?.66:.4}}>
       {labelText}
      </Text>
     </Pressable>;
    })}
   </ScrollView>
  </View>
 </View>;
}
export function MonthYearWheelPicker({value,onChange,minMonth,maxMonth}:{
 value:string;onChange:(value:string)=>void;minMonth?:string;maxMonth?:string;
}){
 const year=Number(value.slice(0,4)),month=Number(value.slice(5,7));
 const monthCode=(y:number,m:number)=>String(y).padStart(4,'0')+'-'+String(m).padStart(2,'0');
 const bounds=calendarBounds(minMonth?minMonth+'-01':undefined,
  maxMonth?maxMonth+'-01':undefined);
 const years=YEARS.filter(y=>y>=Number(bounds.minMonth.slice(0,4))&&
  y<=Number(bounds.maxMonth.slice(0,4)));
 const months=MONTHS.filter(m=>{
  const candidate=monthCode(year,m);
  return candidate>=bounds.minMonth&&candidate<=bounds.maxMonth;
 });
 const asMonth=(m:number)=>onChange(clampCalendarMonth(monthCode(year,m),bounds.minMonth,bounds.maxMonth));
 const asYear=(y:number)=>{
  const candidate=monthCode(y,month);
  onChange(clampCalendarMonth(candidate,bounds.minMonth,bounds.maxMonth));
 };
 return <View testID="calendar-month-year-wheel-picker"
  style={{height:260,flexDirection:'row',gap:spacing.base,paddingHorizontal:spacing.sm,
   alignItems:'center'}}>
  <WheelColumn key={'month-'+year} values={months} selected={month}
   label={number=>MONTH_LABELS[number-1]??''} category="Month" onChange={asMonth}/>
  <WheelColumn values={years} selected={year}
   label={number=>String(number)} category="Year" onChange={asYear}/>
 </View>;
}
