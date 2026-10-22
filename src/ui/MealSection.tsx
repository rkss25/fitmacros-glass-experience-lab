import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronDown,ChevronUp,Copy,Ellipsis,Trash2} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors,flatCardSurface,spacing} from './tokens';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void;
 onCopy:()=>void;onDeleteAll:()=>void};
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete,onCopy,onDeleteAll}:Props){
 const [collapsed,setCollapsed]=useState(false);
 const [menuOpen,setMenuOpen]=useState(false);
 return <View style={{gap:spacing.xs,zIndex:menuOpen?10:0}}>
  <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   <Pressable accessibilityRole="button" accessibilityLabel={(collapsed?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!collapsed}} onPress={()=>setCollapsed(old=>!old)}
    style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
    {collapsed?<ChevronDown size={22} color={colors.ink}/>:<ChevronUp size={22} color={colors.ink}/>}
   </Pressable>
  </View>
  <View style={{...flatCardSurface,overflow:'visible',padding:spacing.base,gap:spacing.md}}>
   <View testID={'meal-summary-'+meal} style={{gap:spacing.xs}}>
    <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
    <Text style={{fontSize:12.5,color:colors.muted}}>{foods.length} {foods.length===1?'Entry':'Entries'}</Text>
    <View testID={'meal-nutrients-'+meal} style={{paddingTop:spacing.xs}}>
     <NutrientStrip nutrients={totals??{}}/>
    </View>
   </View>
   {!collapsed&&foods.length>0&&<View style={{gap:spacing.xs}}>
    <View style={{position:'relative',zIndex:11}}>
     <View testID={'entries-divider-'+meal} style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
      <View style={{width:44}}/>
      <View style={{flex:1,height:1,backgroundColor:colors.line}}/>
      <Text style={{fontSize:13,fontWeight:'600',color:colors.muted}}>Entries</Text>
      <View style={{flex:1,height:1,backgroundColor:colors.line}}/>
      <Pressable testID={'meal-ellipsis-'+meal} accessibilityRole="button"
       accessibilityLabel={'More '+meal+' entry actions'} accessibilityState={{expanded:menuOpen}}
       onPress={()=>setMenuOpen(v=>!v)} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
       <Ellipsis size={21} color={colors.ink}/>
      </Pressable>
     </View>
     {menuOpen&&<View testID={'meal-actions-'+meal} style={{position:'absolute',right:0,top:44,width:188,
      borderRadius:16,backgroundColor:'#FFFFFF',padding:5,zIndex:20,elevation:12,
      borderWidth:1,borderColor:colors.line,
      shadowColor:'#26352B',shadowOpacity:.12,shadowRadius:12,shadowOffset:{width:0,height:4}}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Copy '+meal+' entries to tomorrow'}
       onPress={()=>{setMenuOpen(false);onCopy();}} style={{minHeight:43,flexDirection:'row',
        alignItems:'center',gap:10,paddingHorizontal:10}}>
       <Copy size={17} color={colors.ink}/>
       <View><Text style={{fontSize:14,color:colors.ink}}>Copy</Text>
        <Text style={{fontSize:10,color:colors.muted}}>To tomorrow</Text></View>
      </Pressable>
      <View style={{height:1,backgroundColor:colors.line,marginHorizontal:7}}/>
      <Pressable accessibilityRole="button" accessibilityLabel={'Delete all '+meal+' entries'}
       onPress={()=>{setMenuOpen(false);onDeleteAll();}} style={{minHeight:43,flexDirection:'row',
        alignItems:'center',gap:10,paddingHorizontal:10}}>
       <Trash2 size={17} color={colors.danger}/>
       <Text style={{fontSize:14,color:colors.danger}}>Delete All</Text>
      </Pressable>
     </View>}
    </View>
    {foods.map((entry,index)=><View key={entry.id}>
     {index>0&&<View style={{height:1,backgroundColor:colors.line,marginVertical:spacing.xs}}/>}
     <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName}
       onPress={()=>onDetails(entry)} style={{flex:1,minWidth:0,gap:spacing.xs,
        paddingVertical:spacing.xs,minHeight:51,justifyContent:'center'}}>
       <Text numberOfLines={2} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{entry.foodName}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
       <NutrientStrip nutrients={entry.nutrients}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName}
       onPress={()=>onDelete(entry)} style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
       <Trash2 size={18} strokeWidth={1.9} color={colors.muted}/>
      </Pressable>
     </View>
    </View>)}
   </View>}
  </View>
  <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
   onPress={onAdd} style={{minHeight:44,alignSelf:'flex-end',justifyContent:'center',
    paddingHorizontal:spacing.sm}}>
   <Text style={{fontSize:16,fontWeight:'400',color:colors.accent}}>Add Food</Text>
  </Pressable>
 </View>;
}
