import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronDown,Trash2} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors,spacing,radii} from './tokens';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void};
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete}:Props){
 const [collapsed,setCollapsed]=useState(false);
 return <View style={{gap:spacing.xs}}>
  <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   <Pressable accessibilityRole="button" accessibilityLabel={(collapsed?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!collapsed}} onPress={()=>setCollapsed(value=>!value)}
    style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
    <ChevronDown size={22} color={colors.ink}
     style={{transform:[{rotate:collapsed?'0deg':'180deg'}]}}/>
   </Pressable>
  </View>
  <View style={{backgroundColor:colors.paper,borderRadius:radii.card,overflow:'hidden'}}>
   {collapsed?
    <View style={{paddingHorizontal:spacing.base,paddingTop:spacing.md,
     paddingBottom:totals?spacing.xs:spacing.md,gap:spacing.xs}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>
      {foods.length===0?'No entries':foods.length+' '+(foods.length===1?'Entry':'Entries')}
     </Text>
     {foods.length>0&&<Text numberOfLines={1} style={{fontSize:13,color:colors.muted}}>
      {foods[0]?.foodName}{foods.length>1?' and '+(foods.length-1)+' more':''}
     </Text>}
    </View>:
    foods.length?foods.map((entry,index)=><View key={entry.id}>
     {index>0&&<View style={{height:1,backgroundColor:colors.line,
      marginHorizontal:spacing.base}}/>}
     <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:spacing.base,
      paddingVertical:spacing.sm,gap:spacing.sm}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName}
       onPress={()=>onDetails(entry)} style={{flex:1,minWidth:0,gap:spacing.xs,
        minHeight:49,justifyContent:'center'}}>
       <Text numberOfLines={2} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>
        {entry.foodName}
       </Text>
       <Text style={{fontSize:12,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
       <NutrientStrip nutrients={entry.nutrients}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName}
       onPress={()=>onDelete(entry)} style={{width:44,height:44,
        justifyContent:'center',alignItems:'center'}}>
       <Trash2 size={18} strokeWidth={1.9} color={colors.muted}/>
      </Pressable>
     </View>
    </View>):<Text style={{padding:spacing.base,fontSize:13,color:colors.muted}}>No entries</Text>}
   {totals&&<View testID={'meal-nutrients-'+meal}
    style={{paddingHorizontal:spacing.base,paddingTop:spacing.sm,paddingBottom:spacing.md}}>
    <NutrientStrip nutrients={totals}/>
   </View>}
  </View>
  <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
   onPress={onAdd} style={{minHeight:44,alignSelf:'flex-end',justifyContent:'center',
    paddingHorizontal:spacing.sm}}>
   <Text style={{fontSize:13.5,fontWeight:'600',color:colors.accent}}>Add Food</Text>
  </Pressable>
 </View>;
}
