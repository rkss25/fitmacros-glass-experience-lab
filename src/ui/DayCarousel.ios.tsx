import React,{useMemo} from 'react';
import {PanResponder,View,useWindowDimensions} from 'react-native';
import {Button,HStack,Host,Text as SwiftText,VStack} from '@expo/ui/swift-ui';
import {accessibilityLabel,animation,Animation,background,buttonStyle,cornerRadius,font,frame,glassEffect,foregroundColor} from '@expo/ui/swift-ui/modifiers';
import {dateKey} from '../domain/logic';
import {useReducedMotion} from './motionPreference';
import {useAppearance} from './appearance';
import {colors,spacing} from './tokens';
import {weekDates} from './weekCalendar';
import {swipeWeekDecision} from './weekSwipe';

/** One Apple-owned seven-day date capsule for Logs.
 * The selected day is solid system-blue with white glyphs; an unselected
 * current day is blue text only. SwiftUI supplies the glass, Button feedback,
 * Dynamic Type and selection motion. The RN bridge retains existing diary
 * state and the horizontal swipe-to-change-week behavior.
 */
export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 useAppearance();
 const {width}=useWindowDimensions();
 const reduced=useReducedMotion();
 const viewport=Math.min(440,Math.max(280,width-2*spacing.screen));
 const slot=viewport/7;
 const today=dateKey();
 const days=useMemo(()=>weekDates(selected),[selected]);
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>false,
  onMoveShouldSetPanResponderCapture:(_,gesture)=>
   Math.abs(gesture.dx)>12&&Math.abs(gesture.dx)>Math.abs(gesture.dy)*1.4,
  onPanResponderTerminationRequest:()=>false,
  onPanResponderRelease:(_,gesture)=>{
   const next=swipeWeekDecision(selected,gesture.dx,gesture.vx,viewport);
   if(next.delta)onSelect(next.selected);
  }
 }),[selected,onSelect,viewport]);
 return <View testID="daily-date-carousel" {...responder.panHandlers}
  style={{alignSelf:'center',width:viewport,height:68,marginBottom:spacing.sm}}>
  <Host style={{width:viewport,height:64}}>
   <HStack spacing={0} modifiers={[
    frame({width:viewport,height:64}),
    glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}}),
    ...(reduced?[]:[animation(Animation.spring({duration:.28}),selected)])
   ]}>
    {days.map(day=>{
     const date=new Date(day+'T12:00:00Z');
     const active=day===selected,isToday=day===today;
     const foreground=active?'#FFFFFF':isToday?colors.accent:colors.ink;
     const weekday=date.toLocaleDateString(undefined,{weekday:'short',timeZone:'UTC'});
     const label=(isToday?'Today, ':'')+date.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})+(active?', selected':'');
     return <Button key={day} onPress={()=>onSelect(day)} modifiers={[
      buttonStyle('plain'),frame({width:slot,height:60}),accessibilityLabel(label)
     ]}>
      <VStack spacing={2} modifiers={[
       frame({width:slot-3,height:54}),
       ...(active?[background(colors.accent),cornerRadius(20)]:[])
      ]}>
       <SwiftText modifiers={[font({textStyle:'caption2',weight:active?'semibold':'medium'}),foregroundColor(active?'#FFFFFF':isToday?colors.accent:colors.muted)]}>{weekday}</SwiftText>
       <SwiftText modifiers={[font({textStyle:'title3',weight:active?'semibold':'medium'}),foregroundColor(foreground)]}>{date.getUTCDate().toString()}</SwiftText>
      </VStack>
     </Button>;
    })}
   </HStack>
  </Host>
 </View>;
}
