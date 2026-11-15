import React from 'react';
import {View,useWindowDimensions} from 'react-native';
import {Button,HStack,Host,Image,Text as SwiftText,VStack} from '@expo/ui/swift-ui';
import {accessibilityLabel,background,buttonStyle,font,foregroundStyle,frame,shapes} from '@expo/ui/swift-ui/modifiers';
import {dateKey} from '../domain/logic';
import {weekDates,moveWeekKeepingWeekday} from './weekCalendar';
import {colors,spacing} from './tokens';
import {useAppearance} from './appearance';

const weekday=(day:string)=>new Date(day+'T12:00:00').toLocaleDateString('en-US',{weekday:'short'});
const dayDescription=(day:string)=>new Date(day+'T12:00:00').toLocaleDateString('en-US',{
 weekday:'long',month:'long',day:'numeric',year:'numeric'
});

/** App-specific SwiftUI diary week shortcut. The existing Go to Date sheet
 * remains the system DatePicker for full calendar navigation. No synthetic
 * glass lens, JS gesture recognizer, or artificial native animation.
 */
export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 useAppearance();
 const {width}=useWindowDimensions();
 const days=weekDates(selected),today=dateKey();
 const available=Math.min(width,900)-2*spacing.screen;
 const arrowWidth=28,gap=2;
 const dayWidth=Math.max(28,Math.floor((available-arrowWidth*2-gap*8)/7));
 return <View testID="daily-date-carousel" style={{height:76,marginBottom:spacing.sm}}>
  <Host style={{width:'100%',height:70}}>
   <HStack spacing={gap} modifiers={[frame({height:70})]}>
    <Button onPress={()=>onSelect(moveWeekKeepingWeekday(selected,-1))}
     modifiers={[buttonStyle('plain'),frame({width:arrowWidth,height:64}),
      accessibilityLabel('Previous week')]}>
     <Image systemName="chevron.left" size={13} modifiers={[foregroundStyle(colors.muted)]}/>
    </Button>
    {days.map(day=>{
     const active=day===selected;
     return <Button key={day} onPress={()=>onSelect(day)}
      modifiers={[buttonStyle('plain'),frame({width:dayWidth,height:64}),
       accessibilityLabel(dayDescription(day)+(active?', selected':''))]}>
      <VStack alignment="center" spacing={4} modifiers={[
       frame({width:dayWidth,height:64}),
       ...(active?[background(colors.accent,shapes.roundedRectangle({cornerRadius:15}))]:[])
      ]}>
       <SwiftText modifiers={[font({textStyle:'caption',weight:'medium'}),
        foregroundStyle(active?'#FFFFFF':day===today?colors.accent:colors.muted)]}>{weekday(day)}</SwiftText>
       <SwiftText modifiers={[font({textStyle:'title3',weight:active?'semibold':'medium'}),
        foregroundStyle(active?'#FFFFFF':colors.ink)]}>{Number(day.slice(8,10))}</SwiftText>
      </VStack>
     </Button>;
    })}
    <Button onPress={()=>onSelect(moveWeekKeepingWeekday(selected,1))}
     modifiers={[buttonStyle('plain'),frame({width:arrowWidth,height:64}),
      accessibilityLabel('Next week')]}>
     <Image systemName="chevron.right" size={13} modifiers={[foregroundStyle(colors.muted)]}/>
    </Button>
   </HStack>
  </Host>
 </View>;
}
