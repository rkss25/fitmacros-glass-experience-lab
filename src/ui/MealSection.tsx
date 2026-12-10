import React,{useRef,useState} from 'react';
import {Animated,Platform,Pressable,Text,View,useWindowDimensions,type ViewStyle} from 'react-native';
import {Ellipsis,type LucideIcon} from 'lucide-react-native';
import {DisclosureChevron,CollapsibleContent} from './Disclosure';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {entryPortionDraft,parsePortion} from '../domain/servingAmount';
import {loggedFoodDescriptor} from '../domain/catalogReference';
import {loggedMeasureUnit} from '../domain/confirmationDraft';
import {MoreActionLabel} from './NativeActionMenu';
import {FoodEntryContent,FoodEntryTotal,foodEntryLogRowLayout,foodEntryMetricColumnWidth} from './FoodEntryContent';
import {colors,flatCardSurface,spacing,textRoles,controlSizes,sectionHeading} from './tokens';
import {GroupedMenu,sharedMenuRowStyle,sharedMenuEstimatedHeight} from './ContextualMenu';
import {FloatingModal} from './ModalPresentation';
import type {Rect} from './modalGeometry';

import {useMattePress} from './useMattePress';
import {MatteAction} from './MatteAction';
import {useFlatIconMotion} from './FlatIconAction';
import {NativeMealActionMenu} from './NativeMealActionMenu';
import {buildMealActions} from './mealActionModel';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void;
 onCopy:()=>void;onMove:()=>void;onDeleteAll:()=>void;onHistory:()=>void;
 onCopyEntry:(entry:LogEntry)=>void;onMoveEntry:(entry:LogEntry)=>void;};
const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
const noSelection=Platform.OS==='web'?({userSelect:'none',WebkitUserSelect:'none'} as unknown as ViewStyle):{};

function FoodEntryRow({entry,onDetails,onHold,focused,metricColumnWidth}:{
 entry:LogEntry;onDetails:()=>void;onHold:(x:number,y:number)=>void;focused:boolean;metricColumnWidth:number;
}){
 const {color,trigger,release,cancel,runAction}=useMattePress();
 // The native SwiftUI Menu(primaryAction:) owns BOTH tap and hold on iOS.
 // Its static RN label prevents competing RN press motion, zoom or shadow.
 // The remaining RN Pressable is used only by the non-iOS fallback.
 const holdPoint=useRef({x:0,y:0});
 const didHold=useRef(false);
 const unit=loggedMeasureUnit(entry);
 const content=<FoodEntryContent name={entry.foodName} descriptor={loggedFoodDescriptor(entry)} grams={entry.grams}
  serving={parsePortion(entryPortionDraft(entry,unit).serving)} measureUnit={unit} gramsPerMl={entry.gramsPerMl}
  nutrients={entry.nutrients} metricColumnWidth={metricColumnWidth}/>;
 if(Platform.OS==='ios'){
  return <View testID={'meal-entry-'+entry.id}
   accessible accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName}
   accessibilityHint="Tap to edit; hold for food actions"
   style={{...foodEntryLogRowLayout,gap:0,
    backgroundColor:focused?colors.cardPressed:'transparent'}}>
   {content}
  </View>;
 }
 return <AnimatedPressable testID={'meal-entry-'+entry.id} accessibilityRole="button"
  accessibilityLabel={'Edit '+entry.foodName} accessibilityHint="Hold for food actions"
  onPressIn={e=>{
   trigger();didHold.current=false;
   holdPoint.current={x:e.nativeEvent.pageX,y:e.nativeEvent.pageY};
  }}
  onLongPress={()=>{
   didHold.current=true;release();
   onHold(holdPoint.current.x,holdPoint.current.y);
  }}
  delayLongPress={400}
  onPressOut={release} onTouchCancel={cancel}
  onPress={()=>{if(!didHold.current)runAction(onDetails);}}
  style={{...foodEntryLogRowLayout,gap:0,
   backgroundColor:focused?colors.cardPressed:color,...noSelection}}>
  {content}
 </AnimatedPressable>;
}
function MenuAction({label,accessibilityLabel,color,Icon,onPress,index}:{
 label:string;accessibilityLabel:string;color:string;Icon:LucideIcon;onPress:()=>void;index:number;
}){
 return <MatteAction grouped label={accessibilityLabel} kind="row" surface="floating" feedback="darken" onPress={onPress}
  style={sharedMenuRowStyle(index,50)}>
  <Icon size={18} strokeWidth={1.9} color={color}/>
  <Text selectable={false} style={{...textRoles.contextualLabel,color}}>{label}</Text>
 </MatteAction>;
}
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete,onCopy,onMove,onDeleteAll,onCopyEntry,onMoveEntry,onHistory}:Props){
 const [collapsed,setCollapsed]=useState(false);
 const [menuOpen,setMenuOpen]=useState(false);
 const [menuAnchor,setMenuAnchor]=useState<Rect|null>(null);
 const [entryMenu,setEntryMenu]=useState<LogEntry|null>(null);
 const [entryAnchor,setEntryAnchor]=useState<Rect|null>(null);
 const trigger=useRef<View>(null);
 const {glyphScale:smallMore,trigger:moreDown,release:moreUp,cancel:moreCancel,runAction:moreAction}=useFlatIconMotion();
 const closeMenus=()=>{setMenuOpen(false);setEntryMenu(null);};
 const openBulk=(x:number,y:number)=>{
  if(menuOpen){setMenuOpen(false);return;}
  if(trigger.current&&typeof trigger.current.measureInWindow==='function'){
   trigger.current.measureInWindow((px,py,width,height)=>{setMenuAnchor({x:px,y:py,width,height});setMenuOpen(true);});
  }else{setMenuAnchor({x:x-22,y:y-22,width:44,height:44});setMenuOpen(true);}
 };
 // One canonical set of commands feeds SwiftUI/MenuView and fallback popup.
 const actionsFor=(entry:LogEntry|null)=>buildMealActions(meal,entry,{
  onCopy,onMove,onDeleteAll,onCopyEntry,onMoveEntry,onDelete
 },{hasEntries:foods.length>0,onHistory});
 const menuItems=actionsFor(entryMenu).map(item=>({
  ...item,label:item.title,
  color:item.destructive?colors.danger:colors.ink,
  onPress:()=>{closeMenus();item.onPress();}
 }));
 const {fontScale}=useWindowDimensions();
 const metricColumnWidth=foodEntryMetricColumnWidth(fontScale,foods.map(entry=>({grams:entry.grams,
  measureUnit:loggedMeasureUnit(entry),gramsPerMl:entry.gramsPerMl,nutrients:entry.nutrients})),totals??{});
 return <View style={{gap:spacing.xs,zIndex:menuOpen||entryMenu?10:0}}>
  <View style={{minHeight:sectionHeading.minHeight,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>{meal}</Text>
   {foods.length>0&&<MatteAction kind="row" label={(collapsed?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!collapsed}} onPress={()=>setCollapsed(v=>!v)}
    style={{width:controlSizes.icon,height:controlSizes.icon,borderRadius:22,justifyContent:'center',alignItems:'center',
     ...(Platform.OS==='web'?({WebkitTapHighlightColor:'transparent'} as unknown as ViewStyle):{})}}>
    <DisclosureChevron expanded={!collapsed} size={22}/>
   </MatteAction>}
  </View>
  <View style={{...flatCardSurface,overflow:'visible',padding:spacing.base,gap:spacing.md}}>
   <View testID={'meal-summary-'+meal} style={{zIndex:menuOpen?30:1}}>
    <FoodEntryTotal count={foods.length} nutrients={totals??{}} nutrientsTestID={'meal-nutrients-'+meal} metricColumnWidth={metricColumnWidth}
     trailingAction={(Platform.OS==='ios'?
      <View>
       <NativeMealActionMenu items={actionsFor(null)}>
        <MoreActionLabel testID={'meal-ellipsis-'+meal} label={'More '+meal+' entry actions'}/>
       </NativeMealActionMenu>
      </View>:<Pressable ref={trigger} testID={'meal-ellipsis-'+meal} accessibilityRole="button"
      accessibilityLabel={'More '+meal+' entry actions'} accessibilityState={{expanded:menuOpen}}
      onPressIn={moreDown} onPressOut={moreUp} onTouchCancel={moreCancel}
      onPress={e=>{const x=e.nativeEvent.pageX,y=e.nativeEvent.pageY;
       moreAction(()=>openBulk(x,y));}}
      style={{width:44,height:44,
       alignItems:'center',justifyContent:'center'}}>
      <Animated.View style={{width:44,height:44,alignItems:'center',justifyContent:'center',
       transform:[{scale:smallMore}]}}>
       <Ellipsis size={21} color={colors.ink}/>
      </Animated.View>
     </Pressable>)}/>
   </View>
   {foods.length>0&&<CollapsibleContent expanded={!collapsed}><View style={{gap:0}}>
    <View testID={'entries-divider-'+meal} style={{flexDirection:'row',alignItems:'center',
     gap:spacing.md,minHeight:22}}>
     <View testID={'entries-divider-left-'+meal} style={{flex:1,height:1,backgroundColor:colors.line}}/>
     <Text style={{fontSize:13,fontWeight:'600',color:colors.muted}}>Entries</Text>
     <View testID={'entries-divider-right-'+meal} style={{flex:1,height:1,backgroundColor:colors.line}}/>
    </View>
    {foods.map((entry,index)=><View key={entry.id}>
     {index>0&&<View style={{height:1,backgroundColor:colors.line,marginVertical:spacing.xs}}/>}
     <NativeMealActionMenu shouldOpenOnLongPress items={actionsFor(entry)}
      onPrimaryAction={()=>onDetails(entry)}>
      <FoodEntryRow entry={entry} metricColumnWidth={metricColumnWidth} onDetails={()=>onDetails(entry)} focused={entryMenu?.id===entry.id}
       onHold={(x,y)=>{setMenuOpen(false);
        setEntryAnchor({x:x-22,y:y-20,width:44,height:40});setEntryMenu(entry);}}/>
     </NativeMealActionMenu>
    </View>)}
   </View></CollapsibleContent>}
  </View>
  <FloatingModal visible={Platform.OS!=='ios'&&(menuOpen||entryMenu!==null)} placement="anchored"
   anchorRect={entryMenu?entryAnchor:menuAnchor} onClose={closeMenus}
   estimatedHeight={sharedMenuEstimatedHeight(menuItems.length,50)} testID={entryMenu?'meal-entry-actions-'+meal:'meal-actions-'+meal}>
   <GroupedMenu>
    {menuItems.map((item,index)=><MenuAction key={item.id} {...item} index={index}/>)}
   </GroupedMenu>
  </FloatingModal>
  <MatteAction kind="text" immediate label={'Add food to '+meal}
   onPress={onAdd} style={{minHeight:44,alignSelf:'flex-end',justifyContent:'center',
    paddingHorizontal:spacing.sm}}>
   <Text style={{fontSize:16,fontWeight:'400',color:colors.accent}}>Add Food</Text>
  </MatteAction>
 </View>;
}
