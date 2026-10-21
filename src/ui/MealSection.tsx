import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronDown,ChevronUp,Trash2} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors,flatCardSurface,spacing} from './tokens';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void};
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete}:Props){
 const [collapsed,setCollapsed]=useState(false);
 return <View style={{gap:spacing.xs}}>
  <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   <Pressable accessibilityRole="button" accessibilityLabel={(collapsed?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!collapsed}} onPress={()=>setCollapsed(old=>!old)}
    style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
    {collapsed?<ChevronDown size={22} color={colors.ink}/>:<ChevronUp size={22} color={colors.ink}/>}
   </Pressable>
  </View>
  <View style={{...flatCardSurface,overflow:'hidden',padding:spacing.base,gap:spacing.md}}>
   <View testID={'meal-summary-'+meal} style={{gap:spacing.xs}}>
    <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
    <Text style={{fontSize:12.5,color:colors.muted}}>{foods.length} {foods.length===1?'Entry':'Entries'}</Text>
    <View testID={'meal-nutrients-'+meal} style={{paddingTop:spacing.xs}}>
     <NutrientStrip nutrients={totals??{}}/>
    </View>
   </View>
   {!collapsed&&foods.length>0&&<View style={{gap:spacing.xs}}>
    <View testID={'entries-divider-'+meal} style={{flexDirection:'row',alignItems:'center',gap:spacing.md}}>
     <View style={{flex:1,height:1,backgroundColor:colors.line}}/>
     <Text style={{fontSize:13,fontWeight:'600',color:colors.muted}}>Entries</Text>
     <View style={{flex:1,height:1,backgroundColor:colors.line}}/>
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
