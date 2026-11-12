import React,{useRef,useState} from 'react';
import {Animated,Platform,Pressable,Text,View,type ViewStyle} from 'react-native';
import {Copy,Ellipsis,ArrowRightLeft,Trash2} from 'lucide-react-native';
import {DisclosureChevron,CollapsibleContent} from './Disclosure';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors,flatCardSurface,spacing} from './tokens';
import {GroupedMenu,sharedMenuRowStyle} from './ContextualMenu';
import {FloatingModal} from './ModalPresentation';
import type {Rect} from './modalGeometry';

import {useMattePress} from './useMattePress';
import {MatteAction} from './MatteAction';
import {useFlatIconMotion} from './FlatIconAction';
import {NativeMealActionMenu,type NativeMealAction} from './NativeMealActionMenu';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void;
 onCopy:()=>void;onMove:()=>void;onDeleteAll:()=>void;
 onCopyEntry:(entry:LogEntry)=>void;onMoveEntry:(entry:LogEntry)=>void;};
const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
const noSelection=Platform.OS==='web'?({userSelect:'none',WebkitUserSelect:'none'} as unknown as ViewStyle):{};

function FoodEntryRow({entry,onDetails,onHold,focused}:{
 entry:LogEntry;onDetails:()=>void;onHold:(x:number,y:number)=>void;focused:boolean;
}){
 const {color,trigger,release,runAction}=useMattePress();
 // React Native Pressability owns the hold timer and cancels it on scroll.
 const holdPoint=useRef({x:0,y:0});
 const didHold=useRef(false);
 return <AnimatedPressable testID={'meal-entry-'+entry.id} accessibilityRole="button"
  accessibilityLabel={'Edit '+entry.foodName} accessibilityHint="Hold for food actions"
  onPressIn={e=>{
   trigger();didHold.current=false;
   holdPoint.current={x:e.nativeEvent.pageX,y:e.nativeEvent.pageY};
  }}
  onLongPress={Platform.OS==='ios'?undefined:()=>{
   didHold.current=true;release();
   onHold(holdPoint.current.x,holdPoint.current.y);
  }}
  delayLongPress={400}
  onPressOut={release}
  onPress={()=>{if(!didHold.current)runAction(onDetails);}}
  style={{width:'100%',minHeight:76,borderRadius:16,
   paddingHorizontal:12,paddingVertical:11,gap:5,justifyContent:'center',
   backgroundColor:focused?colors.cardPressed:color,...noSelection}}>
  <Text selectable={false} numberOfLines={2}
   style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{entry.foodName}</Text>
  <Text selectable={false} style={{fontSize:12,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
  <NutrientStrip nutrients={entry.nutrients}/>
 </AnimatedPressable>;
}
function MenuAction({label,accessibilityLabel,color,Icon,onPress,index}:{
 label:string;accessibilityLabel:string;color:string;Icon:typeof Copy;onPress:()=>void;index:number;
}){
 return <MatteAction grouped label={accessibilityLabel} kind="row" surface="floating" feedback="darken" onPress={onPress}
  style={sharedMenuRowStyle(index,50)}>
  <Icon size={18} strokeWidth={1.9} color={color}/>
  <Text selectable={false} style={{fontSize:14.5,fontWeight:'500',color}}>{label}</Text>
 </MatteAction>;
}
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete,onCopy,onMove,onDeleteAll,onCopyEntry,onMoveEntry}:Props){
 const [collapsed,setCollapsed]=useState(false);
 const [menuOpen,setMenuOpen]=useState(false);
 const [menuAnchor,setMenuAnchor]=useState<Rect|null>(null);
 const [entryMenu,setEntryMenu]=useState<LogEntry|null>(null);
 const [entryAnchor,setEntryAnchor]=useState<Rect|null>(null);
 const trigger=useRef<View>(null);
 const {glyphScale:smallMore,trigger:moreDown,release:moreUp,runAction:moreAction}=useFlatIconMotion();
 const closeMenus=()=>{setMenuOpen(false);setEntryMenu(null);};
 const openBulk=(x:number,y:number)=>{
  if(menuOpen){setMenuOpen(false);return;}
  if(trigger.current&&typeof trigger.current.measureInWindow==='function'){
   trigger.current.measureInWindow((px,py,width,height)=>{setMenuAnchor({x:px,y:py,width,height});setMenuOpen(true);});
  }else{setMenuAnchor({x:x-22,y:y-22,width:44,height:44});setMenuOpen(true);}
 };
 const bulk=entryMenu===null;
 const nativeItems=(entry?:LogEntry):NativeMealAction[]=>[
  {id:'copy',title:entry?'Copy':'Copy All',image:'doc.on.doc',onPress:()=>{
   if(entry)onCopyEntry(entry);else onCopy();}},
  {id:'move',title:entry?'Move':'Move All',image:'arrow.left.arrow.right',onPress:()=>{
   if(entry)onMoveEntry(entry);else onMove();}},
  {id:'delete',title:entry?'Delete':'Delete All',image:'trash',destructive:true,onPress:()=>{
   if(entry)onDelete(entry);else onDeleteAll();}}
 ];
 const menuItems=[
  {label:bulk?'Copy All':'Copy',accessibilityLabel:bulk?'Copy '+meal+' entries':'Copy selected food entry',
   Icon:Copy,color:colors.ink,action:()=>{const chosen=entryMenu;closeMenus();if(chosen)onCopyEntry(chosen);else onCopy();}},
  {label:bulk?'Move All':'Move',accessibilityLabel:bulk?'Move all '+meal+' entries':'Move selected food entry',
   Icon:ArrowRightLeft,color:colors.ink,action:()=>{const chosen=entryMenu;closeMenus();if(chosen)onMoveEntry(chosen);else onMove();}},
  {label:bulk?'Delete All':'Delete',accessibilityLabel:bulk?'Delete all '+meal+' entries':'Delete selected food entry',
   Icon:Trash2,color:colors.danger,action:()=>{const chosen=entryMenu;closeMenus();if(chosen)onDelete(chosen);else onDeleteAll();}}
 ];
 return <View style={{gap:spacing.xs,zIndex:menuOpen||entryMenu?10:0}}>
  <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   {foods.length>0&&<MatteAction kind="row" label={(collapsed?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!collapsed}} onPress={()=>setCollapsed(v=>!v)}
    style={{width:44,height:44,borderRadius:22,justifyContent:'center',alignItems:'center',
     ...(Platform.OS==='web'?({WebkitTapHighlightColor:'transparent'} as unknown as ViewStyle):{})}}>
    <DisclosureChevron expanded={!collapsed} size={22}/>
   </MatteAction>}
  </View>
  <View style={{...flatCardSurface,overflow:'visible',padding:spacing.base,gap:spacing.md}}>
   <View testID={'meal-summary-'+meal} style={{gap:spacing.xs,zIndex:menuOpen?30:1}}>
    <View style={{height:26,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
     {foods.length>0&&(Platform.OS==='ios'?
      <View style={{position:'absolute',right:0,top:-9,width:44,height:44}}>
       <NativeMealActionMenu items={nativeItems()}>
        <View testID={'meal-ellipsis-'+meal} accessible accessibilityRole="button"
         accessibilityLabel={'More '+meal+' entry actions'}
         style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
         <Ellipsis size={21} color={colors.ink}/>
        </View>
       </NativeMealActionMenu>
      </View>:<Pressable ref={trigger} testID={'meal-ellipsis-'+meal} accessibilityRole="button"
      accessibilityLabel={'More '+meal+' entry actions'} accessibilityState={{expanded:menuOpen}}
      onPressIn={moreDown} onPressOut={moreUp}
      onPress={e=>{const x=e.nativeEvent.pageX,y=e.nativeEvent.pageY;
       moreAction(()=>openBulk(x,y));}}
      style={{position:'absolute',right:0,top:-9,width:44,height:44,
       alignItems:'center',justifyContent:'center'}}>
      <Animated.View style={{width:44,height:44,alignItems:'center',justifyContent:'center',
       transform:[{scale:smallMore}]}}>
       <Ellipsis size={21} color={colors.ink}/>
      </Animated.View>
     </Pressable>)}
    </View>
    <Text style={{fontSize:12.5,color:colors.muted}}>{foods.length} {foods.length===1?'Entry':'Entries'}</Text>
    <View testID={'meal-nutrients-'+meal} style={{paddingTop:spacing.xs}}>
     <NutrientStrip nutrients={totals??{}}/>
    </View>
   </View>
   {foods.length>0&&<CollapsibleContent expanded={!collapsed}><View style={{gap:spacing.xs}}>
    <View testID={'entries-divider-'+meal} style={{flexDirection:'row',alignItems:'center',
     gap:spacing.md,minHeight:22}}>
     <View testID={'entries-divider-left-'+meal} style={{flex:1,height:1,backgroundColor:colors.line}}/>
     <Text style={{fontSize:13,fontWeight:'600',color:colors.muted}}>Entries</Text>
     <View testID={'entries-divider-right-'+meal} style={{flex:1,height:1,backgroundColor:colors.line}}/>
    </View>
    {foods.map((entry,index)=><View key={entry.id}>
     {index>0&&<View style={{height:1,backgroundColor:colors.line,marginVertical:spacing.xs}}/>}
     <NativeMealActionMenu shouldOpenOnLongPress items={nativeItems(entry)}>
      <FoodEntryRow entry={entry} onDetails={()=>onDetails(entry)} focused={entryMenu?.id===entry.id}
       onHold={(x,y)=>{setMenuOpen(false);
        setEntryAnchor({x:x-22,y:y-20,width:44,height:40});setEntryMenu(entry);}}/>
     </NativeMealActionMenu>
    </View>)}
   </View></CollapsibleContent>}
  </View>
  <FloatingModal visible={Platform.OS!=='ios'&&(menuOpen||entryMenu!==null)} placement="anchored"
   anchorRect={entryMenu?entryAnchor:menuAnchor} onClose={closeMenus}
   estimatedHeight={178} testID={entryMenu?'meal-entry-actions-'+meal:'meal-actions-'+meal}>
   <GroupedMenu>
    {menuItems.map((item,index)=><MenuAction key={item.label} {...item} index={index} onPress={item.action}/>)}
   </GroupedMenu>
  </FloatingModal>
  <MatteAction kind="row" feedback="darken" label={'Add food to '+meal}
   onPress={onAdd} style={{minHeight:44,alignSelf:'flex-end',justifyContent:'center',
    paddingHorizontal:spacing.sm,borderRadius:12}}>
   <Text style={{fontSize:16,fontWeight:'400',color:colors.accent}}>Add Food</Text>
  </MatteAction>
 </View>;
}
