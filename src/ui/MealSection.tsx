import React,{useRef,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {Copy,Ellipsis,Trash2} from 'lucide-react-native';
import {DisclosureChevron,CollapsibleContent} from './Disclosure';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors,flatCardSurface,spacing} from './tokens';
import {FloatingModal} from './ModalPresentation';
import type {Rect} from './modalGeometry';
import {pressFeedback} from './interactionMotion';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void;
 onCopy:()=>void;onDeleteAll:()=>void};
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete,onCopy,onDeleteAll}:Props){
 const [collapsed,setCollapsed]=useState(false);
 const [menuOpen,setMenuOpen]=useState(false);
 const [menuAnchor,setMenuAnchor]=useState<Rect|null>(null);
 const [entryMenu,setEntryMenu]=useState<LogEntry|null>(null);
 const [entryAnchor,setEntryAnchor]=useState<Rect|null>(null);
 const trigger=useRef<View>(null);
 return <View style={{gap:spacing.xs,zIndex:menuOpen?10:0}}>
  <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   {foods.length>0&&<Pressable accessibilityRole="button" accessibilityLabel={(collapsed?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!collapsed}} onPress={()=>setCollapsed(old=>!old)}
    style={({pressed})=>[{width:44,height:44,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon')]}>
    <DisclosureChevron expanded={!collapsed} size={22}/>
   </Pressable>}
  </View>
  <View style={{...flatCardSurface,overflow:'visible',padding:spacing.base,gap:spacing.md}}>
   <View testID={'meal-summary-'+meal} style={{gap:spacing.xs,zIndex:menuOpen?30:1}}>
    <View style={{height:26,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
     {foods.length>0&&<Pressable ref={trigger} testID={'meal-ellipsis-'+meal} accessibilityRole="button"
      accessibilityLabel={'More '+meal+' entry actions'} accessibilityState={{expanded:menuOpen}}
      onPress={event=>{if(menuOpen){setMenuOpen(false);return;}
       if(trigger.current&&typeof trigger.current.measureInWindow==='function'){
        trigger.current.measureInWindow((x,y,width,height)=>{setMenuAnchor({x,y,width,height});setMenuOpen(true);});
       }else{
        setMenuAnchor({x:event.nativeEvent.pageX-22,y:event.nativeEvent.pageY-22,width:44,height:44});
        setMenuOpen(true);
       }}} style={({pressed})=>[{position:'absolute',right:0,top:-9,width:44,height:44,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'icon')]}>
      <Ellipsis size={21} color={colors.ink}/>
     </Pressable>}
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
     <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
      <Pressable testID={'meal-entry-'+entry.id} accessibilityRole="button"
       accessibilityLabel={'Edit '+entry.foodName}
       accessibilityHint="Hold for more food actions"
       onLongPress={event=>{
        setEntryAnchor({x:event.nativeEvent.pageX-24,y:event.nativeEvent.pageY-20,width:48,height:42});
        setEntryMenu(entry);
       }} delayLongPress={400}
       onPress={()=>onDetails(entry)} style={({pressed})=>[{flex:1,minWidth:0,gap:spacing.xs,
        padding:spacing.xs,marginHorizontal:-spacing.xs,borderRadius:15,
        backgroundColor:pressed||entryMenu?.id===entry.id?colors.cardPressed:'transparent',
        minHeight:51,justifyContent:'center'},pressFeedback(pressed,'row')]}>
       <Text numberOfLines={2} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{entry.foodName}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
       <NutrientStrip nutrients={entry.nutrients}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName}
       onPress={()=>onDelete(entry)} style={({pressed})=>[{width:44,height:44,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon')]}>
       <Trash2 size={18} strokeWidth={1.9} color={colors.muted}/>
      </Pressable>
     </View>
    </View>)}
   </View></CollapsibleContent>}
  </View>
  <FloatingModal visible={entryMenu!==null} placement="anchored" anchorRect={entryAnchor}
   spotlight onClose={()=>setEntryMenu(null)} estimatedHeight={260}
   testID={'meal-entry-actions-'+meal}>
   {entryMenu&&<View style={{gap:6}}>
    <View testID="focused-food-entry" style={{backgroundColor:colors.paper,
     borderRadius:17,padding:10,gap:5}}>
     <Text numberOfLines={2} style={{fontSize:14,fontWeight:'600',color:colors.ink}}>{entryMenu.foodName}</Text>
     <Text style={{fontSize:12,color:colors.muted}}>{displayNumber(entryMenu.grams)} g</Text>
     <NutrientStrip nutrients={entryMenu.nutrients} compact/>
    </View>
    <Pressable accessibilityRole="button" accessibilityLabel="Edit selected food entry"
     onPress={()=>{const chosen=entryMenu;setEntryMenu(null);if(chosen)onDetails(chosen);}}
     style={({pressed})=>[{minHeight:48,justifyContent:'center',paddingHorizontal:10,
      borderRadius:12,backgroundColor:pressed?colors.cardPressed:'transparent'},pressFeedback(pressed,'row')]}>
     <Text style={{fontSize:14,color:colors.ink}}>Edit</Text>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Delete selected food entry"
     onPress={()=>{const chosen=entryMenu;setEntryMenu(null);if(chosen)onDelete(chosen);}}
     style={({pressed})=>[{minHeight:48,justifyContent:'center',paddingHorizontal:10,
      borderRadius:12,backgroundColor:pressed?colors.cardPressed:'transparent'},pressFeedback(pressed,'row')]}>
     <Text style={{fontSize:14,color:colors.danger}}>Delete</Text>
    </Pressable>
   </View>}
  </FloatingModal>
  <FloatingModal visible={menuOpen} placement="anchored" anchorRef={trigger} anchorRect={menuAnchor}
   onClose={()=>setMenuOpen(false)} estimatedHeight={132} testID={'meal-actions-'+meal}>
   <View style={{gap:1}}>
    {([
     {label:'Copy',hint:'Choose dates',Icon:Copy,color:colors.ink,
      action:()=>{setMenuOpen(false);onCopy();}},
     {label:'Delete All',hint:'',Icon:Trash2,color:colors.danger,
      action:()=>{setMenuOpen(false);onDeleteAll();}}
    ]).map((item,i)=><React.Fragment key={item.label}>
     {i>0&&<View style={{height:1,backgroundColor:'rgba(95,101,106,.13)',marginHorizontal:10,marginVertical:3}}/>}
     <Pressable accessibilityRole="button" accessibilityLabel={(item.label==='Delete All'?'Delete all':item.label)+' '+meal+' entries'}
      onPress={item.action} style={({pressed})=>[{minHeight:52,flexDirection:'row',alignItems:'center',
       gap:12,paddingHorizontal:12,paddingVertical:5},pressFeedback(pressed,'row')]}>
      <item.Icon size={18} strokeWidth={1.9} color={item.color}/>
      <View style={{flex:1,gap:2}}>
       <Text style={{fontSize:14.5,fontWeight:'500',color:item.color}}>{item.label}</Text>
       {item.hint?<Text style={{fontSize:11,color:colors.muted}}>{item.hint}</Text>:null}
      </View>
     </Pressable>
    </React.Fragment>)}
   </View>
  </FloatingModal>
  <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
   onPress={onAdd} style={({pressed})=>[{minHeight:44,alignSelf:'flex-end',justifyContent:'center',
    paddingHorizontal:spacing.sm},pressFeedback(pressed,'control')]}>
   <Text style={{fontSize:16,fontWeight:'400',color:colors.accent}}>Add Food</Text>
  </Pressable>
 </View>;
}
